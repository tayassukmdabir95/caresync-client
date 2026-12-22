import ControlPreview from "@/components/starter/control-preview";
import ApiStatus from "@/components/starter/api-status";
import Directory from "@/components/starter/directory";

export default function HomePage() {
  return (
    <>
      <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-primary">PROJECT SETUP</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">CareSync workspace</h1>
          <p className="mt-4 max-w-md leading-7 text-slate-600">
            Check the server connection and explore the planned pages. These previews use no patient data.
          </p>
          <ControlPreview />
        </div>
        <ApiStatus />
      </div>
      <Directory />
    </>
  );
}
