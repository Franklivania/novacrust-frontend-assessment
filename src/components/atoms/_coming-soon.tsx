import { useState } from "react";
import { Button } from "../ui/button";
import Input from "../ui/input";
import Label from "../ui/label";
import { Icon } from "@iconify/react";

export default function ComingSoon({ title }: { title?: string }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setEmail("");
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) {
      setError("");
    }
  };

  return (
    <section role="alert" aria-label="Coming Soon" className="w-full md:min-h-84 flex flex-col mt-6 px-4 md:px-0 m-auto">
      <h1 className="text-center font-clash text-primary font-medium!">Coming Soon!</h1>
      <p className="text-center text-xl! text-gray-600 font-outfit mt-2">
        {title || "This feature"} is almost here.
        Enter your email and we&apos;ll let you know the moment it&apos;s live.
      </p>

      <form onSubmit={handleSubmit} className="grid gap-2 flex-1 mt-5">
        <span className="inline-flex flex-col gap-3">
          <Label>Email</Label>
          <Input 
            type="email" 
            placeholder="Enter your email" 
            className={`rounded-full ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
            value={email}
            onChange={handleChange}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? "email-error" : undefined}
          />
          {error && (
            <span 
              id="email-error" 
              className="text-sm text-red-500 font-outfit px-3"
              role="alert"
            >
              {error}
            </span>
          )}
        </span>

        {success && (
          <span className="w-full flex items-center gap-2 bg-green-50 rounded-md text-sm text-green-700 font-outfit px-3">
            Email submitted successfully
            <Icon icon="si:check-circle-fill" className="size-4 text-green-500" />
          </span>
        )}

        <Button type="submit" className="rounded-full py-6">Update Me</Button>
      </form>
    </section>
  )
}
