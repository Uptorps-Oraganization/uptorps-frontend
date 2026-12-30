import { SpinnerCircle } from "@/components/ui/spinner";

export const AuthStateCheckLoader = (props: { showText: boolean }) => {
  return (
    <>
      <div className="flex flex-1 flex-col items-center justify-center text-primary">
        <SpinnerCircle className="size-6 md:size-8 lg:size-10" />

        {props.showText && (
          <section className="mt-4">
            <h1 className="text-sm md:text-lg font-bold">Checking authentication state.....</h1>
          </section>
        )}
      </div>
    </>
  );
};
