"use client"

import { useActionState } from "react";
import { Card, CardHeader, CardTitle, CardContent} from "@/components/ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import Link from "next/link";
import { registerAction } from "@/actions/auth";


export function RegisterForm(){
    const [state, formAction, isPending] = useActionState(registerAction, null);
    return(
        <Card className="bg-app-card border-app-border w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle className="text-white text-center text-3xl sm:text-4xl font-bold">
                    Sujeito 
                    <span className="text-brand-primary">Pizza</span>
                    </CardTitle>
            </CardHeader>
            <CardContent>
                <form className="space-y-4" action={formAction}>
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-white">Nome</Label>
                        <Input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Digite seu nome"
                            required
                            minLength={3}
                            className="text-white bg-app-background border border-app-background"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-white">Email</Label>
                        <Input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Digite seu email..."
                            required
                            minLength={3}
                            className="text-white bg-app-background border border-app-background"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password" className="text-white">Senha</Label>
                        <Input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Digite sua Senha"
                            required
                            minLength={3}
                            className="text-white bg-app-background border border-app-background"
                        />
                    </div>
                    <Button type="submit" className="w-full bg-brand-primary text-white hover:bg-brand-primary">
                        {isPending ? "Criando Conta..." : "Criar Conta"}
                    </Button>
                    <p className="text-center text-sm text-gray-100">
                        Ja tem uma conta?{" "}
                        <Link href="/login" className="text-brand-primary font-semibold">Faça o Login</Link>
                    </p>
                </form>
            </CardContent>
        </Card>
    )
}