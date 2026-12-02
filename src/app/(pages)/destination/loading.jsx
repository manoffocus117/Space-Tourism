import { Spinner } from "@/components/ui/spinner";

const loading = () => {
      return (
            <div className="h-screen flex items-center justify-center ">
                  <Spinner className={"size-14"} />
            </div>
      );
};

export default loading;
