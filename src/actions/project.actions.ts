'use server';

import { prisma } from '../lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getProjects() {
  try {
    return await prisma.project.findMany({
      orderBy: { createdAt: 'desc' }
    });
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    return [];
  }
}

export async function createProject(formData: FormData) {
  try {
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const tagsString = formData.get('tags') as string;
    const link = formData.get('link') as string;
    const color = formData.get('color') as string;

    if (!title || !description) throw new Error('Title and description are required');

    const tags = tagsString ? tagsString.split(',').map(t => t.trim()).filter(t => t !== "") : [];

    const newProject = await prisma.project.create({
      data: {
        title,
        description,
        tags,
        link: link || null,
        color: color || 'from-blue-500 to-cyan-400',
        isVisible: true,
      },
    });

    revalidatePath('/admin');
    revalidatePath('/');

    return { success: true, project: newProject };
  } catch (error) {
    console.error('Failed to create project:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function toggleProjectVisibility(id: string, currentStatus: boolean) {
  try {
    await prisma.project.update({
      where: { id },
      data: { isVisible: !currentStatus }
    });
    revalidatePath('/admin');
    revalidatePath('/');
  } catch (error) {
    console.error("Failed to toggle visibility:", error);
  }
}

export async function deleteProjectAction(id: string) {
  try {
    await prisma.project.delete({ where: { id } });
    revalidatePath('/admin');
    revalidatePath('/');
  } catch (error) {
    console.error("Failed to delete project:", error);
  }
}