import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { SignInDataType, SignUpDataType } from "@/typesnschemas/schemas/AuthSchemas";
import type { AccountSelectType } from "@/typesnschemas/types/DataTypes";
import { MousePointerClick } from "lucide-react";
import { useController } from "react-hook-form";

export const AccountSelect = ({ control, errors }: AccountSelectType) => {
  const { field } = useController<SignInDataType | SignUpDataType>({
    name: "role",
    control,
  });

  return (
    <>
      <Label htmlFor={field.value == "STUDENT" ? "STUDENT" : "TEACHER"} className="self-start inline-flex text-[14px] mb-3">
        <MousePointerClick className="w-5 h-5" />
        Select Account Type
      </Label>
      <RadioGroup id="role" value={field.value ?? ""} onValueChange={field.onChange} className="flex flex-row justify-center items-center mb-3 space-x-2" disabled>
        <div className="flex items-center gap-1 cursor-pointer">
          <RadioGroupItem value="STUDENT" id="student" />
          <Label htmlFor="student">STUDENT</Label>
        </div>
        <div className="flex items-center gap-1 cursor-pointer">
          <RadioGroupItem value="TEACHER" id="teacher" />
          <Label htmlFor="teacher">TEACHER</Label>
        </div>
      </RadioGroup>

      {errors?.role && <p className="text-xs text-destructive">{errors?.role?.message as string}</p>}
    </>
  );
};
