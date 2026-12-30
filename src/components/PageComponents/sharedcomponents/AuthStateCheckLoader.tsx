import { SpinnerCircle } from "@/components/ui/spinner";

export const AuthStateCheckLoader = (props: { showText: boolean }) => {
  return (
    <>
      <div className="flex flex-1 flex-col items-center justify-center text-primary">
        <SpinnerCircle className="size-4 md:size-6 lg:size-8" />

        {props.showText && (
          <section className="mt-4">
            <h1 className="text-sm md:text-lg font-bold">Checking authentication state.....</h1>
          </section>
        )}
      </div>
    </>
  );
};
