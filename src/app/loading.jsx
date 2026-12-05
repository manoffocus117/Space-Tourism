import { Spinner } from "@/components/ui/spinner";

const Loading = () => {
      return (
            <div className="w-full h-screen flex items-center justify-center">
                  <Spinner className={"size-5xl"} />
            </div>
      );
};

export default Loading;
