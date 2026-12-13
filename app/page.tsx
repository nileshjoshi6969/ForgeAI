"use client";

import { useState } from "react";
import { projectTypes, ProjectType } from "@/data/projectTypes";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [selectedProject, setSelectedProject] =
    useState<ProjectType | null>(null);

  return (
    <main className="min-h-screen bg-[#08090c] text-white">
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="text-xl font-semibold">
            Forge<span className="text-violet-400">AI</span>
          </div>

          <div className="flex gap-6 text-sm text-gray-400">
            <button className="hover:text-white">Projects</button>
            <button className="hover:text-white">Modules</button>
            <button className="hover:text-white">GitHub</button>
          </div>
        </div>
      </nav>

      <section className="mx-auto max-w-5xl px-6 pb-20 pt-24 text-center">
        <div className="mb-6 inline-flex rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
          Build software from verified modules
        </div>

        <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
          What do you want
          <br />
          <span className="text-violet-400">to build?</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
          Describe your idea and ForgeAI will combine reusable modules with AI
          generated code to create your application.
        </p>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] p-3">
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Build a marketplace where college students can buy and sell used products..."
            className="h-36 w-full resize-none bg-transparent p-5 text-lg outline-none placeholder:text-gray-600"
          />

          <div className="flex items-center justify-between border-t border-white/10 px-3 pt-3">
            <span className="text-sm text-gray-500">
              Next.js • TypeScript • PostgreSQL
            </span>

            <button
              disabled={!prompt.trim()}
              className="rounded-xl bg-violet-600 px-6 py-3 font-medium transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Generate →
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold">Start with a project type</h2>

          <p className="mt-2 text-gray-500">
            Choose one of our first five supported application architectures.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projectTypes.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`rounded-2xl border p-6 text-left transition ${
                selectedProject?.id === project.id
                  ? "border-violet-500 bg-violet-500/10"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
              }`}
            >
              <div className="text-3xl">{project.icon}</div>

              <h3 className="mt-5 text-xl font-semibold">{project.name}</h3>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.modules.slice(0, 4).map((module) => (
                  <span
                    key={module}
                    className="rounded-md bg-white/5 px-2 py-1 text-xs text-gray-400"
                  >
                    {module}
                  </span>
                ))}

                {project.modules.length > 4 && (
                  <span className="rounded-md bg-white/5 px-2 py-1 text-xs text-gray-500">
                    +{project.modules.length - 4}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>

        {selectedProject && (
          <div className="mt-10 rounded-2xl border border-violet-500/30 bg-violet-500/[0.06] p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="text-sm text-violet-400">SELECTED PROJECT</p>

                <h3 className="mt-2 text-2xl font-semibold">
                  {selectedProject.icon} {selectedProject.name}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedProject.modules.map((module) => (
                    <span
                      key={module}
                      className="rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-sm text-gray-300"
                    >
                      ✓ {module}
                    </span>
                  ))}
                </div>
              </div>

              <button className="shrink-0 rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:bg-gray-200">
                Configure →
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
