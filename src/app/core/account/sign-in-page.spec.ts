import { TestBed } from '@angular/core/testing';
import { PageDriver } from '../../../testing/page-driver';
import { I18n } from '../i18n/i18n';
import { provideI18n } from '../i18n/provide-i18n';
import { Account } from './account';
import { SignInPage } from './sign-in-page';

describe('SignInPage', () => {
  const signIn = vi.fn();

  const setup = async () => {
    signIn.mockReset();
    TestBed.configureTestingModule({
      providers: [
        provideI18n(),
        { provide: Account, useValue: { signIn, status: () => 'signedOut' } },
      ],
    });
    await TestBed.inject(I18n).use('en');
    return PageDriver.open(SignInPage);
  };

  it('asks for both fields before trying', async () => {
    const page = await setup();
    await page.type('Email', 'ada@vmeste.test');
    await page.click(page.button('Sign in'));

    expect(signIn).not.toHaveBeenCalled();
    expect(page.text).toContain('Fill in your email and password.');
    expect(page.input('Password').getAttribute('aria-invalid')).toBe('true');
    expect(page.input('Email').getAttribute('aria-invalid')).toBe('false');
  });

  it('explains a failure and keeps what was typed', async () => {
    const page = await setup();
    signIn.mockResolvedValueOnce('wrongDetails').mockResolvedValueOnce('signedIn');
    await page.type('Email', ' ada@vmeste.test ');
    await page.type('Password', ' secret ');
    await page.click(page.button('Sign in'));

    // Spaces can be part of a password, but never of an address.
    expect(signIn).toHaveBeenCalledWith('ada@vmeste.test', ' secret ');
    expect(page.text).toContain('That email and password don’t match.');
    expect(page.input('Password').value).toBe(' secret ');

    await page.click(page.button('Sign in'));
    expect(page.text).not.toContain('don’t match');
  });
});
