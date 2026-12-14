# ანდრია ურუმაშვილი — React Portfolio

პორტფოლიო React-ით, **react-router** როუტინგით. მთავარი გვერდი დაყოფილია კომპონენტებად; გამეორებადი ელემენტები — reusable კომპონენტებია.

## სტეკი

- React 19 + Vite
- react-router 7 (`createBrowserRouter`)
- Tailwind CSS v4

## გვერდები (routes)

| მისამართი | გვერდი | აღწერა |
|---|---|---|
| `/` | `HomePage` | Hero, პროექტები, უნარები, კონტაქტი |
| `/about` | `AboutPage` | ბიო, პრინციპები, უნარები |
| `/login` | `AuthPage` | რეგისტრაცია / შესვლა (JWT) |
| `/users` | `UsersPage` | დაცული გვერდი — Express API (`/api/users`) + axios |
| `*` | `NotFoundPage` | 404 |

## ავტორიზაცია (JWT)

`/login` — დამოუკიდებელი გვერდი ორი რეჟიმით: **შესვლა** და **რეგისტრაცია**.

- ფორმის ვალიდაცია: სახელი (≥2), ელფოსტის ფორმატი, პაროლი (≥6), პაროლის დადასტურება.
- სერვერის შეცდომები ქართულად: `409` — ელფოსტა დაკავებულია, `401` — არასწორი მონაცემები.
- ტოკენი ინახება `localStorage`-ში; axios ავტომატურად ამატებს `Authorization: Bearer <token>` header-ს.
- `401` პასუხისას სესია იშლება და მომხმარებელი გადადის `/login`-ზე.
- `/users` დაცულია `ProtectedRoute`-ით — ავტორიზაციის გარეშე გადამისამართდება `/login`-ზე (დაბრუნების მისამართის შენახვით).
- გვერდის გადატვირთვისას ტოკენი მოწმდება `GET /api/auth/me`-თი.
- დემო ანგარიში: `demo@geolab.ge` / `demo1234`.

## API (ბექენდი: portfolio-api)

`GET http://localhost:3000/api/users` — მომხმარებლების სია ჩემი Express სერვერიდან, axios-ით (JWT-ით დაცული).

`UsersPage`-ზე მუშაობს ძებნა სახელით, username-ით, ელფოსტით, კომპანიითა და ქალაქით; ასევე loading / error / empty მდგომარეობები და retry.

- `src/api/client.js` — axios ინსტანსი (`baseURL`, timeout, JWT interceptor, error interceptor)
- `src/api/users.js` — `getUsers()`
- `src/api/auth.js` — `register()`, `login()`, `me()`
- `src/auth/AuthContext.jsx` — სესიის მდგომარეობა (login / register / logout)
- `src/auth/storage.js` — ტოკენის შენახვა `localStorage`-ში
- მისამართი იცვლება `.env`-ით: `VITE_API_URL=http://localhost:3000`
- CORS სერვერზე მოწესრიგებულია (`Access-Control-Allow-Origin`, preflight `OPTIONS` → 204)

**ბექენდის რეპოზიტორია:** https://github.com/ANDRIANOTCAUGHT/andria-urumashvili-portfolio-api

## კომპონენტები

**გვერდის:** `Layout` (Header + Outlet + Footer), `Header` (burger მენიუ), `Hero`, `About`, `Projects`, `Skills`, `Contact`, `Footer`

**Reusable:** `ProjectCard`, `SkillCard`, `LearningCard`, `InfoCard`, `UserCard`, `Button`, `Badge`, `Tag`, `SectionHeading`, `Icon`

მონაცემები: `src/data.js`

## გაშვება

```bash
npm install
npm run dev
```

http://localhost:5173/

> `/users` გვერდისთვის საჭიროა ბექენდი: https://github.com/ANDRIANOTCAUGHT/andria-urumashvili-portfolio-api — `npm start` (http://localhost:3000). საჭიროებისას დააყენეთ `VITE_API_URL` `.env`-ში.

```bash
npm run build
npm run preview
```

## კონტაქტი

andria.urumashvilite06@geolab.edu.ge
