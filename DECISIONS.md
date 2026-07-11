Stack I chose
for frontend is React with TypeScript. TypeScript provides static typing, which can help catch errors early in the development process and improve code quality.

For backend, I chose Node.js with Express and TypeScript. TypeScript again provides static typing, which can help catch errors early in the development process.

Chose neon instead of supabase because i am creating the backend from scratch and neon provides a more flexible and customizable solution for building a backend. Supabase is a great option for quickly setting up a backend, but it may not provide the level of control and customization that I need for this project. Neon scales to 0 and supabase sleeps after 1 week of inactivity

Did the database setup and created the feedback table with the following columns: id, category, comment, email, rating, status, createdAt. The category column is an enum with a fixed set of values. The createdAt column is indexed for faster queries on the dashboard.

Now moving to phase 3 and will be creating the API endpoints for the feedback table.

I already created the health check endpoint
First i will create

created the prisma client instance in one file and exported it to be used in other files. This allows for a single instance of the prisma client to be used throughtout the application, which helps improe performance and reduce the number of connecctions to the databse.

Installed the zod library for input validation
