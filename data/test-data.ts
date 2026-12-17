// Demo accounts published on the saucedemo.com login page.
export const USERS = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
} as const;

export const PASSWORD = 'secret_sauce';

export const CUSTOMER = {
  firstName: 'Ali',
  lastName: 'Tan',
  postalCode: '84000',
};

// Where the setup project saves the logged-in session (git-ignored).
export const AUTH_FILE = 'playwright/.auth/standard_user.json';
