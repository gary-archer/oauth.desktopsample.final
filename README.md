# Final OAuth Desktop App

[![Codacy Badge](https://api.codacy.com/project/badge/Grade/4c74baaeb2de4d4189800314630d7522)](https://app.codacy.com/gh/gary-archer/oauth.desktopsample.final?utm_source=github.com&utm_medium=referral&utm_content=gary-archer/oauth.desktopsample.final&utm_campaign=Badge_Grade)

[![Known Vulnerabilities](https://snyk.io/test/github/gary-archer/oauth.desktopsample.final/badge.svg)](https://snyk.io/test/github/gary-archer/oauth.desktopsample.final)

## Overview

The final cross-platform desktop app, secured with OAuth and OpenID Connect:

- The app uses the AppAuth pattern to implement a code flow with PKCE.
- The app receives the login response using a private use URI scheme handler.

## Views

The desktop app provides basic navigation between views, to render fictional investment resources.  
Its data is returned from an internet investments API that uses OAuth claims-based authorization.  
The app uses user attributes from both the OpenID Connect userinfo endpoint and its API. 

![Desktop App Views](./images/views.jpg)

## Local Development Quick Start

### Prerequisites

Your local computer must have the following tools:

- Node.js 26+

### Run the Code

Build and run the app with the following command:

```bash
./start.sh
```

Run a login in the system browser so that the app cannot access the user's credentials:  

![Desktop App Login](./images/login.jpg)

You can sign in using my AWS Cognito test account:

```text
- User: guestuser@example.com
- Password: GuestPassword1
```

You can also package a platform-specific executable and run a release build of the app:

```bash
./package.sh
```

## Programming Languages

- The app uses Electron with TypeScript, and views use React.

## Cloud Infrastructure

AWS S3 and Cloudfront provide HTTPS internet URLs for the following app resources:

- An external web page for the login redirect URI, for reliable response handling and password autofill.
- An external web page for the post logout redirect URI, for reliable response handling.

## Further Information

- The [Final Desktop App](https://github.com/gary-archer/oauth.blog/tree/master/public/posts/final-desktop-sample-overview.mdx) posts explain the setup and OAuth integration.  
- The [API Journey - Client Side](https://github.com/gary-archer/oauth.blog/tree/master/public/posts/api-journey-client-side.mdx) post provides details on reliability behaviors.
