import { getProjects } from '@/actions/project.actions';
import ProjectManager from '@/components/ProjectManager';

export const revalidate = 0; // Always fetch fresh data

export default async function AdminDashboard() {
  const projects = await getProjects();

  return <ProjectManager initialProjects={projects} />;
}
