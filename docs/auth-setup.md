# Syponex Phase 1 authentication

Use a development Supabase project and Node.js 22 or newer. The app uses Supabase Auth for email and password accounts. Name and phone are stored as user metadata. The phone number is collected for the profile and email is the verified sign-in identity. The authenticated account ID in Supabase Auth can be used to link wallets in a later phase.

## Local and Vercel configuration

Put the following in `.env.local` for local development. Add the same variable names to the Vercel Preview environment and redeploy. Use your project's URL and publishable key.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

In Supabase Authentication:

1. Enable the Email provider and **Confirm email**. Set the minimum password length to at least eight characters and require an uppercase letter and a digit if using the app's password rules.
2. In **Email Templates**, edit **Confirm signup** and **Reset password** to show the one-time code using `{{ .Token }}`. Remove the default confirmation link from both templates. For example, use `<p>Your Syponex code is <strong>{{ .Token }}</strong>.</p>`. The app accepts the full code at any supported Supabase email OTP length (6 to 10 digits).
3. For public email delivery, configure custom SMTP. Supabase's built-in SMTP can deliver only to authorized Supabase project team addresses.
4. Set the Site URL to the relevant Syponex environment. OTPs are typed into the app, so no callback route is required for these flows.

Use test accounts in the preview. Set Production variables separately after verifying email delivery and the flows below.

## Acceptance checks

- Open `/dashboard` and `/dashboard/settings` signed out. Both should redirect to `/login`.
- Register and confirm that sign-in requires verification. Request another code if needed. Enter the signup code and confirm the dashboard shows the new user's name and email.
- Sign out and reopen the dashboard. Sign in with the verified email and password.
- Request a password reset. An invalid code should fail. A valid code should set the new password and end the session. Confirm that the old password fails and the new password works.
- Check that wallet funding shows as unavailable and no demo bank account number is displayed.

Only authentication and profile display are live in this phase. Wallet balances and purchase history are demo data.
