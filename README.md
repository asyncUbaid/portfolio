# Getting Started with Create React App

## Google Sheets configuration

The portfolio loads its content from a published Google spreadsheet. Create a
`.env.local` file in the project root and set:

```env
REACT_APP_GOOGLE_SHEET_ID=your_spreadsheet_id
```

Use the spreadsheet ID from its URL, ensure the spreadsheet is accessible to
the OpenSheet service, and verify that the worksheet tabs are named `Profile`,
`Skills`, `Experience`, `Projects`, `Tools`, `Socials`, and `Stats`. Restart the development
server after changing environment variables. `.env.local` is ignored by Git.

### Projects worksheet

Add a worksheet tab named `Projects`. Use the following column headers in row 1
(spelling and capitalization matter):

| Column | What to enter |
| --- | --- |
| `Order` | Optional number; smaller numbers appear first. |
| `Visible` | Optional `TRUE`/`FALSE`; `FALSE` hides a row. |
| `Featured` | Optional `TRUE` to show the project in a larger featured card. |
| `Project` | Project name (required). |
| `Status` | `Live` or `In development`. A project without a live URL is treated as in development. |
| `Company` | Company or organization connected to the project. |
| `Role` | Your role on the project. |
| `Period` | Dates or period, for example `Jan 2024 – Jun 2024`. |
| `Description` | Short project overview. |
| `MyWork` | Your responsibilities, contributions, or outcome. |
| `TechStack` | Technologies separated by commas, for example `React, Node.js, PostgreSQL`. |
| `ImageURLs` | Public image URLs separated by commas. The first is the cover; up to three more appear as thumbnails. |
| `LiveURL` | Deployed project URL, if available. |
| `SourceURL` | Repository or source URL; shown as “View source” for projects still in development. |

Example row:

```text
1 | TRUE | TRUE | Analytics Dashboard | In development | Acme | Frontend Developer | 2024 | A dashboard for exploring product usage. | Built the responsive dashboard and reusable chart components. | React, TypeScript, Recharts | https://example.com/dashboard.png, https://example.com/chart.png | | https://github.com/example/dashboard
```

Keep the spreadsheet publicly accessible to the OpenSheet service, and use
publicly accessible image URLs. Add at least one project row to populate the
section.

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
