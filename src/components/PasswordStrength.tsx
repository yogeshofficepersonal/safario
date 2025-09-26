import { useMemo } from "react";
import { Progress } from "./ui/progress";
import { Check, X } from "lucide-react";

interface PasswordStrengthProps {
  password: string;
  className?: string;
}

interface PasswordCriteria {
  label: string;
  met: boolean;
}

export function PasswordStrength({ password, className = "" }: PasswordStrengthProps) {
  const criteria = useMemo((): PasswordCriteria[] => {
    const hasLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    return [
      { label: "At least 8 characters", met: hasLength },
      { label: "Uppercase letter", met: hasUppercase },
      { label: "Lowercase letter", met: hasLowercase },
      { label: "Number", met: hasNumber },
      { label: "Special character", met: hasSpecial },
    ];
  }, [password]);

  const strength = useMemo(() => {
    const metCriteria = criteria.filter(c => c.met).length;
    return (metCriteria / criteria.length) * 100;
  }, [criteria]);

  const strengthLabel = useMemo(() => {
    if (strength < 40) return { label: "Weak", color: "text-red-600" };
    if (strength < 80) return { label: "Medium", color: "text-yellow-600" };
    return { label: "Strong", color: "text-green-600" };
  }, [strength]);

  if (!password) return null;

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Password Strength</span>
          <span className={`text-sm font-medium ${strengthLabel.color}`}>
            {strengthLabel.label}
          </span>
        </div>
        <Progress value={strength} className="h-2" />
      </div>
      
      <div className="space-y-2">
        <span className="text-sm text-muted-foreground">Requirements:</span>
        {criteria.map((criterion, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            {criterion.met ? (
              <Check className="w-4 h-4 text-green-600" />
            ) : (
              <X className="w-4 h-4 text-red-600" />
            )}
            <span className={criterion.met ? "text-green-600" : "text-muted-foreground"}>
              {criterion.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}