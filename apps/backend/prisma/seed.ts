import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const org = await prisma.organization.upsert({
    where: { slug: 'acme-demo' },
    update: {},
    create: { name: 'Acme Inc.', slug: 'acme-demo', plan: 'pro', industry: 'Technology' },
  });

  const passwordHash = await bcrypt.hash('password123', 12);

  await prisma.user.upsert({
    where: { email: 'admin@acme.com' },
    update: {},
    create: {
      name: 'Admin User', email: 'admin@acme.com', passwordHash,
      role: 'admin', organizationId: org.id, jobTitle: 'CEO',
    },
  });

  const project = await prisma.project.create({
    data: {
      name: 'Website Redesign', description: 'Redesign the company website',
      organizationId: org.id, ownerId: (await prisma.user.findFirst({ where: { organizationId: org.id } }))!.id,
      status: 'active', priority: 'high', color: '#3b82f6',
    },
  });

  await prisma.task.createMany({
    data: [
      { title: 'Design new homepage', projectId: project.id, status: 'in_progress', priority: 'high', reporterId: (await prisma.user.findFirst())!.id },
      { title: 'Write copy for about page', projectId: project.id, status: 'todo', priority: 'medium', reporterId: (await prisma.user.findFirst())!.id },
      { title: 'Set up CI/CD pipeline', projectId: project.id, status: 'done', priority: 'urgent', reporterId: (await prisma.user.findFirst())!.id },
    ],
  });

  console.log('Seed complete ✓');
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1); });
