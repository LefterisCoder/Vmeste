import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { PageDriver, stubAnimate, stubDialog } from '../../../testing/page-driver';
import { addDays, toLocalDate } from '../../core/dates/local-date';
import { I18n } from '../../core/i18n/i18n';
import { provideI18n } from '../../core/i18n/provide-i18n';
import { Trip, TripDetails, TripSaving } from './data/trip';
import { TRIPS_REPOSITORY } from './data/trips-repository';
import { TripPage } from './trip-page/trip-page';
import { TripsPage } from './trips-page/trips-page';
import { Toasts } from '../../shared/toast/toasts';

describe('The pages for trips', () => {
  const today = toLocalDate(new Date());
  const add = vi.fn<(trip: TripDetails) => Promise<void>>();
  const update = vi.fn<(id: string, trip: TripDetails) => Promise<void>>();
  const deleted = vi.fn<(id: string) => Promise<void>>();
  const putAside = vi.fn<(id: string, cents: number) => Promise<void>>();
  const removeSavings = vi.fn<(ids: readonly string[]) => Promise<void>>();
  let trips: readonly Trip[] | Error;
  let page: PageDriver;

  const lviv: Trip = {
    id: 'lviv',
    name: 'Lviv',
    goalCents: 900_00,
    startsOn: addDays(today, 100),
    endsOn: addDays(today, 107),
    savings: [saving('b', 100_00), saving('a', 200_00)],
  };
  const openList = async (list: typeof trips) => {
    trips = list;
    page = await PageDriver.open(TripsPage);
    await vi.waitFor(() => expect(page.element.querySelector('.skeleton')).toBeNull());
  };
  const openTrip = async (trip: Trip = lviv, tripId = trip.id) => {
    trips = [trip];
    page = await PageDriver.open(TripPage, { tripId });
    await vi.waitFor(() => expect(page.element.querySelector('.skeleton')).toBeNull());
  };
  const submit = async () => {
    const forms = page.element.querySelectorAll('form');
    forms[forms.length - 1].dispatchEvent(new Event('submit'));
    await page.settle();
  };

  beforeEach(async () => {
    stubDialog();
    stubAnimate();
    localStorage.clear();
    for (const change of [add, update, deleted, putAside, removeSavings]) {
      change.mockReset().mockResolvedValue();
    }
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideI18n(),
        {
          provide: TRIPS_REPOSITORY,
          useValue: {
            load: async () => {
              if (trips instanceof Error) {
                throw trips;
              }
              return trips;
            },
            saved: () => undefined,
            onChange: () => () => undefined,
            add,
            update,
            delete: deleted,
            putAside,
            removeSavings,
          },
        },
      ],
    });
    await TestBed.inject(I18n).use('en');
  });

  it('lists the trips and what we have for them', async () => {
    await openList([lviv]);
    expect(page.text).toMatch(/Lviv In 100 days\s+€300 of €900/);
    expect(page.element.querySelector('li a')?.getAttribute('href')).toBe('/today/trips/lviv');
  });

  it('says so when there are none, or when they do not load', async () => {
    await openList([]);
    expect(page.text).toContain('No trips yet');
    await openList(new Error('offline'));
    expect(page.text).toContain('We couldn’t load your trips.');
  });

  it('plans a trip, and forgets the end when the start is taken out', async () => {
    await openList([]);
    await page.click(page.button('Plan a trip'));
    await submit();
    expect(page.text).toContain('Write where you’re going.');
    expect(page.text).toContain('Write an amount like 25 or 19.99.');
    await page.type('Where to?', ' Japan ');
    await page.type('How much do you need?', '4500');
    await page.type('From', '2099-05-08');
    await page.type('Until', '2099-05-01');
    await submit();
    expect(page.text).toContain('This is before the first day.');
    expect(add).not.toHaveBeenCalled();
    await page.type('From', '');
    await submit();
    expect(add).toHaveBeenCalledExactlyOnceWith({
      name: 'Japan',
      goalCents: 4500_00,
      startsOn: null,
      endsOn: null,
    });
    expect(page.element.querySelector('dialog')).toBeNull();
    expect(TestBed.inject(Toasts).current()?.message).toBe('Added: Japan');
  });

  it('puts an amount aside', async () => {
    await openTrip();
    expect(page.text).toMatch(/€300 of €900/);
    expect(page.text).toContain('€600 to go');
    await submit();
    expect(page.text).toContain('Write an amount like 25 or 19.99.');
    await page.click(page.button('€20'));
    await submit();
    expect(putAside).toHaveBeenCalledExactlyOnceWith('lviv', 20_00);
    expect(TestBed.inject(Toasts).current()?.message).toBe('€20 put aside');
    expect(page.input('I put aside').value).toBe('');
  });

  it('keeps the typed amount when it was not saved', async () => {
    putAside.mockRejectedValue(new Error('offline'));
    await openTrip();
    await page.type('I put aside', '12,50');
    await submit();
    expect(putAside).toHaveBeenCalledWith('lviv', 12_50);
    expect(TestBed.inject(Toasts).current()).toBeNull();
    expect(page.input('I put aside').value).toBe('12,50');
    expect(page.element.querySelector('app-put-aside .field-error')?.textContent.trim()).not.toBe(
      '',
    );
    await page.type('I put aside', '');
    await submit();
    expect(page.text).toContain('Write an amount like 25 or 19.99.');
  });

  it('takes an amount out of the total at once, and puts it back', async () => {
    await openTrip();
    await page.click(page.button('Remove €100 from'));
    expect(page.text).toMatch(/€200 of €900/);
    await page.click(page.button('Undo'));
    expect(page.text).toMatch(/€300 of €900/);
    expect(removeSavings).not.toHaveBeenCalled();
  });

  it('says when we have it all', async () => {
    await openTrip({ ...lviv, goalCents: 300_00 });
    expect(page.text).toContain('You have it all together!');
    expect(page.text).not.toContain('to go');
  });

  it('changes a trip', async () => {
    await openTrip();
    await page.click(page.button('Edit trip'));
    expect(page.input('How much do you need?').value).toBe('900');
    await page.type('How much do you need?', '1.000');
    await submit();
    expect(update).toHaveBeenCalledExactlyOnceWith('lviv', {
      name: 'Lviv',
      goalCents: 1000_00,
      startsOn: lviv.startsOn,
      endsOn: lviv.endsOn,
    });
  });

  it('asks before it deletes a trip, then goes back to the list', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    await openTrip();
    await page.click(page.button('Edit trip'));
    await page.click(page.button('Delete trip'));
    expect(page.text).toContain('Delete Lviv?');
    expect(deleted).not.toHaveBeenCalled();
    await page.click(page.button('Delete'));
    expect(deleted).toHaveBeenCalledExactlyOnceWith('lviv');
    expect(navigate).toHaveBeenCalledWith('/today/trips', { replaceUrl: true });
  });

  it('says so when a trip is gone', async () => {
    await openTrip(lviv, 'other');
    expect(page.text).toContain('This trip isn’t here.');
  });
});

function saving(person: 'a' | 'b', cents: number): TripSaving {
  return { id: `${person}${cents}`, person, cents, createdAt: new Date().toISOString() };
}
