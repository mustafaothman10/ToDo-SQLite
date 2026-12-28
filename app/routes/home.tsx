import { useState, type FormEvent } from "react";
import {
  X,
} from "lucide-react";
import Summary from "~/components/home/Summary";
import Field from "~/components/general/Field";
import TextArea from "~/components/general/TextArea";
import Select from "~/components/general/Select";
import type Participant from "~/types/participant.type";
import type Task from "~/types/task.type";
import type Project from "~/types/project.type";
import { actions } from "./constants";

type ModalType = "participant" | "task" | "project";



const modalTitles: Record<ModalType, string> = {
  participant: "Add participant",
  task: "Add task",
  project: "Add project",
};

export default function Home() {
  const [activeModal, setActiveModal] = useState<ModalType | null>(null);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({});

  function closeModal() {
    setActiveModal(null);
    setSubmitted(false);
    setFormData({});
  }

  function openModal(type: ModalType) {
    setActiveModal(type);
    setSubmitted(false);
    setFormData(
      type === "task"
        ? { status: "To do", project: "" }
        : type === "project"
          ? { status: "Planning" }
          : {},
    );
  }

  function updateField(name: string, value: string) {
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function fieldError(name: string) {
    const value = (formData[name] ?? "").trim();
    if (!value) return "This field is required.";
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "Enter a valid email address.";
    }
    if (name === "phone" && !/^[+\d][\d\s()-]{6,}$/.test(value)) {
      return "Enter a valid phone number.";
    }
    return "";
  }

  const requiredFields: Record<ModalType, string[]> = {
    participant: ["name", "email", "phone", "role"],
    task: ["title", "description", "project", "dueDate", "status"],
    project: ["title", "description", "endDate", "status"],
  };

  const errors = activeModal
    ? requiredFields[activeModal].reduce<Record<string, string>>((result, name) => {
      const error = fieldError(name);
      if (error) result[name] = error;
      return result;
    }, {})
    : {};

  function fieldProps(name: string) {
    return {
      value: formData[name] ?? "",
      onChange: (value: string) => updateField(name, value),
      error: submitted && Boolean(errors[name]),
      errorMessage: errors[name],
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;

    if (activeModal === "participant") {
      setParticipants((items) => [
        ...items,
        {
          id: items.length + 1,
          name: formData.name.trim(),
          email: formData.email.trim(),
          role: formData.role.trim(),
          phone: formData.phone.trim(),
        },
      ]);
    }

    if (activeModal === "task") {
      setTasks((items) => [
        ...items,
        {
          id: items.length + 1,
          creator: 1, // Placeholder for creator ID
          title: formData.title.trim(),
          description: formData.description.trim(),
          project: formData.project,
          dueDate: formData.dueDate,
          status: formData.status,
          time: new Date().toTimeString().slice(0, 8),
          date: new Date().toISOString(),
        },
      ]);
    }

    if (activeModal === "project") {
      setProjects((items) => [
        ...items,
        {
          id: items.length + 1,
          title: formData.title.trim(),
          description: formData.description.trim(),
          status: formData.status,
          startDate: new Date().toISOString(),
          endDate: formData.endDate,
          responsible: 1, // Placeholder for responsible participant ID
        },
      ]);
    }

    closeModal();
  }

  return (
    <div className="min-h-[calc(100vh-72px)] bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Workspace
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">Quick add</h1>
          <p className="mt-2 text-slate-600">
            Create participants, tasks, and projects from one place.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {actions.map(({ type, label, description, icon: Icon, color }) => (
            <button
              key={type}
              type="button"
              onClick={() => openModal(type)}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <span className={`rounded-xl p-3 ${color}`}>
                <Icon aria-hidden="true" size={22} />
              </span>
              <span>
                <span className="block font-semibold text-slate-950">{label}</span>
                <span className="mt-1 block text-sm text-slate-500">{description}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Summary title="Participants" count={participants.length} items={participants.map((item) => item.name)} />
          <Summary title="Tasks" count={tasks.length} items={tasks.map((item) => item.title)} />
          <Summary title="Projects" count={projects.length} items={projects.map((item) => item.title)} />
        </div>
      </div>

      {activeModal ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h2 id="modal-title" className="text-lg font-semibold text-slate-950">
                {modalTitles[activeModal]}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-950"
              >
                <X aria-hidden="true" size={20} />
              </button>
            </div>

            <form key={activeModal} onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
              {activeModal === "participant" ? (
                <>
                  <Field label="Name" type="text" name="name" {...fieldProps("name")} />
                  <Field label="Email" name="email" type="email" {...fieldProps("email")} />
                  <Field label="Phone" name="phone" type="tel" placeholder="e.g. +1 555 123 4567" {...fieldProps("phone")} />
                  <Field label="Role" name="role" placeholder="e.g. Designer" {...fieldProps("role")} />
                </>
              ) : null}

              {activeModal === "task" ? (
                <>
                  <Field label="Task title" name="title" {...fieldProps("title")} />
                  <TextArea label="Description" name="description" {...fieldProps("description")} />
                  <Select label="Project" name="project" {...fieldProps("project")}>
                    <option value="">Select a project</option>
                    {projects.length ? (
                      projects.map((project) => (
                        <option key={project.title} value={project.title}>
                          {project.title}
                        </option>
                      ))
                    ) : (
                      <option value="" disabled>No projects available</option>
                    )}
                  </Select>
                  <Field label="Due date" name="dueDate" type="date" {...fieldProps("dueDate")} />
                  <Select label="Status" name="status" {...fieldProps("status")}>
                    <option>To do</option>
                    <option>In progress</option>
                    <option>Done</option>
                  </Select>
                </>
              ) : null}

              {activeModal === "project" ? (
                <>
                  <Field label="Project name" name="title" {...fieldProps("title")} />
                  <TextArea label="Description" name="description" {...fieldProps("description")} />
                  <Field label="End date" name="endDate" type="date" {...fieldProps("endDate")} />
                  <Select label="Status" name="status" {...fieldProps("status")}>
                    <option>Planning</option>
                    <option>Active</option>
                    <option>Completed</option>
                  </Select>
                </>
              ) : null}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  Add
                </button>
              </div>
            </form>
          </section>
        </div>
      ) : null}
    </div>
  );
}


