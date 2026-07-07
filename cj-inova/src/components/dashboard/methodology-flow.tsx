"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { methodologyFlow } from "@/lib/methodology";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function MethodologyFlow() {
  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle className="text-base">Como nascem as inovações</CardTitle>
        <CardDescription>
          &ldquo;Nos apaixonamos pela dor, não pela solução.&rdquo; Todo projeto segue este ciclo.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-0">
          {methodologyFlow.map((step, index) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.07 }}
              className="flex flex-1 items-center gap-2"
            >
              <div className="flex flex-1 flex-col items-center gap-2 rounded-lg px-3 py-3 text-center">
                <div className="flex size-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <step.icon className="size-[18px]" />
                </div>
                <div>
                  <p className="text-sm font-medium">{step.label}</p>
                  <p className="mt-0.5 hidden text-xs text-muted-foreground sm:block">
                    {step.description}
                  </p>
                </div>
              </div>
              {index < methodologyFlow.length - 1 && (
                <ArrowRight className="hidden size-4 shrink-0 text-muted-foreground/50 lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
