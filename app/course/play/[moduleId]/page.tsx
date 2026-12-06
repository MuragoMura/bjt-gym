import { notFound } from "next/navigation";
import {
  getModuleById,
  learningModules,
  stageMeta,
} from "@/data/japanese/modules";
import { ModulePlayer } from "@/components/learning/ModulePlayer";

type PageProps = {
  params: Promise<{
    moduleId: string;
  }>;
};

export function generateStaticParams() {
  return learningModules.map((learningModule) => ({
    moduleId: learningModule.id,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { moduleId } = await params;
  const learningModule = getModuleById(moduleId);

  if (!learningModule) {
    return {
      title: "Module not found",
    };
  }

  return {
    title: `${learningModule.title} | ${stageMeta[learningModule.stage].label}`,
    description: learningModule.description,
  };
}

export default async function PlayModulePage({ params }: PageProps) {
  const { moduleId } = await params;
  const learningModule = getModuleById(moduleId);

  if (!learningModule) {
    notFound();
  }

  return <ModulePlayer module={learningModule} />;
}
