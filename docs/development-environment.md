# Development environment

Install the following tools before starting.

- Node.js 22.22.3 or newer within the Node 22 line, including npm. Angular 22 also supports compatible Node 24 and 26 releases. Check the Angular compatibility table when upgrading.
- .NET 10 SDK, version 10.0.300 or a later compatible 10.0 feature band. The repository pins the SDK in `global.json`.
- PostgreSQL for future database-backed work. The health endpoint currently runs without a database.
- Git, VS Code for Angular, and Visual Studio Community with the ASP.NET and web development workload for .NET. Install a Visual Studio version that supports .NET 10.

Check installations with `node --version`, `npm --version`, `dotnet --version`, and `git --version`. Open the repository root in VS Code and install the recommended extensions when prompted.

Use the official Node.js, .NET, PostgreSQL, Git, and editor installers for your operating system. Keep SDK and package patch releases updated as appropriate.

## Installation

1. Install Node.js from [nodejs.org](https://nodejs.org/en/download). Include npm in the installation.
2. Install the [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0). The runtime alone cannot build the solution.
3. Install [Git](https://git-scm.com/downloads), [VS Code](https://code.visualstudio.com/download), and [Visual Studio Community](https://visualstudio.microsoft.com/vs/community/). In Visual Studio Installer, select the ASP.NET and web development workload.
4. Install [PostgreSQL](https://www.postgresql.org/download/) when you are ready for database work. Keep the password in your local secret store.
5. Open a new terminal and run the version checks above. If the SDK is not found, check the installation and the repository's `global.json`.
