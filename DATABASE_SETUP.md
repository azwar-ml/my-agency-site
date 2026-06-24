# Database Setup Guide

This guide will walk you through setting up your Prisma and PostgreSQL (Neon) database connection.

## What I've Already Done For You:

✅ Created `prisma/schema.prisma` with the Project model  
✅ Created `.env.local` with placeholder DATABASE_URL  
✅ Updated `package.json` to include @prisma/client and @prisma/cli  
✅ Created `src/actions/project.actions.ts` with all CRUD operations  
✅ Created `src/components/ProjectManager.tsx` (interactive client component)  
✅ Rewrote `src/app/admin/page.tsx` (server component fetching real data)  
✅ Created placeholder pages for /admin/projects, /admin/messages, /admin/settings  

---

## What YOU Need To Do:

### Step 1: Set Up Neon PostgreSQL Database

1. Go to [Neon.tech](https://neon.tech/) and create a free account
2. Create a new project
3. Go to **Connection String** and copy your PostgreSQL connection URL
   - It will look like: `postgresql://user:password@your-project.neon.tech/your_database_name?sslmode=require`

### Step 2: Update `.env.local`

1. Open `d:\My\my-agency-site\.env.local`
2. Replace the placeholder DATABASE_URL with your actual Neon connection string:

```
DATABASE_URL="postgresql://user:password@your-project.neon.tech/your_database?sslmode=require"
```

### Step 3: Install Dependencies

Run this command in your terminal:

```bash
npm install
```

This will install:
- `@prisma/client` - Prisma database client
- `@prisma/cli` - Prisma CLI tools

### Step 4: Generate Prisma Client

```bash
npx prisma generate
```

This creates the Prisma client code based on your schema.

### Step 5: Create and Apply Migrations

```bash
npx prisma migrate dev --name init
```

This will:
1. Create the `projects` table in your Neon database
2. Generate migration files in `prisma/migrations/`
3. Create `prisma/client.js` automatically

**What to name the migration:** When prompted, enter `init` (or any descriptive name)

### Step 6: Verify Database Setup

```bash
npx prisma studio
```

This opens Prisma Studio (a GUI) at `http://localhost:5555` where you can:
- View your `projects` table
- Manually add test projects
- Verify the connection is working

---

## Step 7: Seed Initial Data (Optional)

If you want to add sample projects automatically, create `prisma/seed.ts`:

```typescript
import { prisma } from '@/lib/prisma';

async function main() {
  const projects = await prisma.project.createMany({
    data: [
      {
        title: 'AI Chatbot Assistant',
        description: 'An intelligent conversational agent designed to automate customer support.',
        tags: ['Python', 'NLP', 'Flask'],
        color: 'from-blue-500 to-cyan-400',
        isVisible: true,
      },
      {
        title: 'Vision Control System',
        description: 'A gesture-recognition system that allows users to control system settings.',
        tags: ['OpenCV', 'Python', 'AI'],
        color: 'from-purple-500 to-pink-500',
        isVisible: true,
      },
      {
        title: 'Smart Dashboard',
        description: 'A real-time analytics dashboard with dynamic data visualization.',
        tags: ['Next.js', 'Tailwind', 'React'],
        color: 'from-emerald-500 to-teal-400',
        isVisible: true,
      },
    ],
  });

  console.log(`Created ${projects.count} projects`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

Then run:
```bash
npx prisma db seed
```

---

## Step 8: Start Your Dev Server

```bash
npm run dev
```

Visit:
- **Frontend:** http://localhost:3000
- **Admin Dashboard:** http://localhost:3000/admin

---

## Testing the Admin Dashboard

1. Go to http://localhost:3000/admin
2. Click "Add Project" button
3. Fill in the form with project details
4. Click "Create Project"
5. The table should instantly update with your new project
6. Toggle visibility, delete projects, etc.

---

## Troubleshooting

### Issue: `DATABASE_URL is not set` error
**Solution:** Make sure `.env.local` exists in the root directory with a valid PostgreSQL URL.

### Issue: `Cannot find module '@prisma/client'`
**Solution:** Run `npm install` again to ensure dependencies are installed.

### Issue: Migration fails
**Solution:** 
1. Check your DATABASE_URL is correct
2. Make sure Neon project is active
3. Try: `npx prisma db push` (alternative to migrate)

### Issue: "relation 'public.projects' does not exist"
**Solution:** Run the migration again: `npx prisma migrate dev`

---

## File Structure After Setup

```
my-agency-site/
├── prisma/
│   ├── schema.prisma        ✅ Database schema
│   ├── migrations/          (created after migration)
│   └── seed.ts              (optional)
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   ├── layout.tsx   (sidebar nav)
│   │   │   ├── page.tsx     (server component)
│   │   │   ├── projects/page.tsx
│   │   │   ├── messages/page.tsx
│   │   │   └── settings/page.tsx
│   ├── actions/
│   │   └── project.actions.ts ✅ Server Actions (CRUD)
│   ├── components/
│   │   └── ProjectManager.tsx ✅ Client component (interactive UI)
│   └── lib/
│       └── prisma.ts        ✅ Prisma client instance
├── .env.local               ✅ Database connection (your secret!)
└── package.json             ✅ Updated with Prisma deps
```

---

## How The Architecture Works

```
┌─────────────────────────────────────────────────────────┐
│  src/app/admin/page.tsx (Server Component)              │
│  - Fetches projects from database via getProjects()     │
│  - Passes data to ProjectManager                        │
└────────────────┬────────────────────────────────────────┘
                 │ initialProjects (Server Data)
                 ▼
┌─────────────────────────────────────────────────────────┐
│  src/components/ProjectManager.tsx (Client Component)   │
│  - Renders interactive UI (table, buttons, modal)       │
│  - Calls Server Actions on button clicks                │
│  - Updates state in real-time                           │
└────────────┬────────────────────┬──────────────┬────────┘
             │                    │              │
             ▼                    ▼              ▼
    createProject()    toggleProjectVisibility() deleteProjectAction()
    (Server Action)    (Server Action)          (Server Action)
             │                    │              │
             └────────┬───────────┴──────────────┘
                      ▼
        Database (Neon PostgreSQL via Prisma)
                      │
         revalidatePath('/admin') + revalidatePath('/')
                      │
            ▼ Fresh data returned to page
```

---

## Next Steps After Setup

Once your database is running:

1. ✅ All admin links should work (no more 404s)
2. ✅ Add/edit/delete projects from the dashboard
3. ✅ Projects with `isVisible: true` will appear on the public homepage
4. ✅ Build out other admin modules (messages, settings, etc.)

---

Need help? Check the error logs in your terminal or contact support.
