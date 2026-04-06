"use client"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { signUpSchema } from "@/app/schemas/auth";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";

export default function SignUpPage() {
    const from = useForm({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
        },
    })
    const onSubmit = (data: any) => {
        console.log(data);
    }
    return (
        <Card>
            <CardHeader>
                <CardTitle>Sign Up</CardTitle>
                <CardDescription>
                    Create an account to get started
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={from.handleSubmit(onSubmit)}>
                    <FieldGroup className="gap-y-4">
                        <Controller name="name"
                            control={from.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>
                                        Full Name
                                    </FieldLabel>
                                    <Input {...field} aria-invalid={!!fieldState.error} placeholder="Full Name" />
                                    {fieldState.error && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller name="email"
                            control={from.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>
                                        Email
                                    </FieldLabel>
                                    <Input {...field} aria-invalid={!!fieldState.error} placeholder="Email" />
                                    {fieldState.error && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller name="password"
                            control={from.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>
                                        Password
                                    </FieldLabel>
                                    <Input {...field} aria-invalid={!!fieldState.error} placeholder="Password" type="password" />
                                    {fieldState.error && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Button type="submit">Sign Up</Button>
                    </FieldGroup>
                </form>
            </CardContent>
        </Card>
    )
}