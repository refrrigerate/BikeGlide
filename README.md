# BikeGlide (React + Vite)
Run: `npm install` then `npm run dev` (open the URL shown). Build: `npm run build`.
Photos (bikes, cities, hero background) are in `public/images/`. Each bike's file name is set in `src/data.js` (`img`). A styled placeholder shows if a photo is missing.

## Google sign-in
The "Continue with Google" / "Sign up with Google" buttons work in two modes:
- **Real Google accounts (default):** uses the project's OAuth Web client ID, set in `src/lib/google.js`. It is public by design, not a secret.
  Every address the site runs on must be listed under Authorised JavaScript origins for that ID at https://console.cloud.google.com/apis/credentials: `http://localhost:5173` for `npm run dev`, and the Vercel URL (e.g. `https://bike-glide.vercel.app`).
  To use a different client ID, copy `.env.example` to `.env`, put it in `VITE_GOOGLE_CLIENT_ID=`, and restart `npm run dev`.
- **Demo mode:** set `VITE_GOOGLE_CLIENT_ID=demo` in `.env`. A small account picker asks for a name and Gmail address, then signs you in.
Code: `src/lib/google.js`, `src/components/GoogleButton.jsx`, `googleLogin` in `src/context/AppContext.jsx`.

## Syllabus map
- JSX, components, props, lists, conditional rendering: all of `src/components` and `src/pages`
- useState / useEffect / useRef / useMemo / useCallback: Browse.jsx, BookingModal.jsx, Navbar.jsx, ScrollTop.jsx, AppContext.jsx
- Custom hooks: `useLocalStorage`, `useDebounce`, `useForm`
- Lifting state up + Context: `AppContext.jsx` (auth, favourites, bookings, theme, toasts)
- React Router, nested + dynamic + protected routes, 404: `App.jsx`, `BikeDetail.jsx` (`/bikes/:id`)
- Forms, validation, reusable inputs: `useForm.js`, `Field.jsx`, `Auth.jsx`
- Modal, tabs, dropdowns, toast, search/filter/sort: BookingModal, Browse, Bookings, Toasts
- Browser storage + JSON: `useLocalStorage.js`
