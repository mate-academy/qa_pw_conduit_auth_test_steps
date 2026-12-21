import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { SignInPage } from '../../src/pages/SignInPage';
import { HomePage } from '../../src/pages/HomePage';

let signInPage;
let homePage;
let user;

test.beforeEach(async ({ page, request }) => {
  signInPage = new SignInPage(page);
  homePage = new HomePage(page);

  user = {
    username: `${faker.person.firstName()}_${faker.person.lastName()}`,
    email: faker.internet.email().toLowerCase(),
    password: 'newpass123!',
  };

  const response = await request.post(
    'https://conduit.mate.academy/api/users',
    {
      data: {
        user,
      },
    },
  );
  if (!response.ok()) {
    throw new Error(
      `Failed to create sign-in fixture: ${await response.text()}`,
    );
  }
});

test('Successful `Sign in` flow test', async () => {
  await signInPage.open();
  await signInPage.fillEmailField(user.email);
  await signInPage.fillPasswordField(user.password);
  await signInPage.clickSignInButton();

  await homePage.assertYourFeedTabIsVisible();
});
