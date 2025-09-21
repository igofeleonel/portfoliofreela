/* eslint-disable import/no-named-as-default-member */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable unused-imports/no-unused-vars */
"use client";

import emailjs from "@emailjs/browser";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CircleCheck, CircleXIcon, Loader2Icon } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "../_hooks/use-toast";
import PhoneInput from "./PhoneInput";

const SERVICE_DATA = [
  { id: 1, title: "Landing Page" },
  { id: 2, title: "E-commerce" },
  { id: 3, title: "Site Institucional" },
] as const;

type Service = (typeof SERVICE_DATA)[number];

const formSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, { message: "Nome precisa ter pelo menos 3 caracteres" }),
  email: z.string().trim().email({ message: "Digite um email inválido" }),
  telephone: z
    .string()
    .min(11, {
      message: "O número de telefone deve contar exatamente 11 dígitos.",
    })
    .regex(
      /^\(\d{2}\) \d{5}-\d{4}$/,
      "Telefone inválido. Use o formato (XX) XXXXX-XXXX",
    ),
  service: z.string().nonempty("Selecione um tipo de serviços"),
  message: z
    .string()
    .trim()
    .min(10, { message: "Mensagem precisa ter pelo menos 10 caracteres" })
    .max(500, { message: "Mensagem não pode ter mais de 500 caracteres" }),
});

type FormSchema = z.infer<typeof formSchema>;

export const ContactSection = () => {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      email: "",
      telephone: "",
      service: "",
      message: "",
    },
  });

  const { toast } = useToast();
  const {
    formState: { isSubmitting },
  } = form;

  const onSubmit = async (data: FormSchema) => {
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: data.username,
          email: data.email,
          telephone: data.telephone,
          service: data.service,
          message: data.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );

      toast({
        description: (
          <div className="flex items-center gap-2">
            <CircleCheck
              className="rounded-full border border-green-500 p-1 text-green-500"
              size={20}
            />
            <p className="font-bold">Formulário enviado com sucesso!</p>
          </div>
        ),
      });

      form.reset();
    } catch (error) {
      console.error(error);
      toast({
        description: (
          <div className="flex items-center gap-2">
            <CircleXIcon className="text-primary h-6 w-6" />
            <p className="font-bold">Erro ao enviar o formulário!</p>
          </div>
        ),
        variant: "destructive",
      });
    }
  };

  return (
    <div id="contact" className="w-full px-4 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-center text-3xl font-bold sm:text-4xl">
        Entre em <span className="text-blue-600">contato</span>
      </h1>

      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
        {/* Coluna da esquerda */}
        <motion.div
          className="mt-6 mb-12 flex flex-col gap-4 md:col-span-1"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-lg font-semibold sm:text-xl md:text-2xl lg:text-3xl">
            Vamos conversar sobre{" "}
            <span className="text-blue-600">seus próximos projetos</span>
          </h3>
          <p className="text-sm font-medium sm:text-base">
            Pronto para transformar seus próximos projetos em realidade? Vamos
            conversar e criar algo incrível juntos!
          </p>
          <div className="flex flex-col gap-3 sm:gap-4">
            {[
              "Desempenho e Velocidade Otimizados",
              "Design Profissional e Personalizado",
              "Experiência de Usuário",
              "Cumprimento de Prazos",
            ].map((text, idx) => (
              <span
                key={idx}
                className="text-muted-foreground flex items-center gap-2 text-sm sm:text-base"
              >
                <CircleCheck
                  size={18}
                  className="rounded-full border border-green-600 p-1 text-green-600"
                />
                {text}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Formulário */}
        <motion.div
          className="mt-6 mb-12 md:col-span-2" // <- Adicionado mb-12 para espaçamento inferior
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex w-full flex-col gap-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome</FormLabel>
                      <FormControl>
                        <Input placeholder="Digite o seu nome" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="Digite o seu email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="telephone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Telefone</FormLabel>
                      <FormControl>
                        <PhoneInput {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Selecione o serviço desejado</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione um tipo de serviço" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {SERVICE_DATA.map((service) => (
                            <SelectItem key={service.id} value={service.title}>
                              {service.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="sm:col-span-2">
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mensagem</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Digite sua mensagem aqui..."
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Botão de envio com espaço inferior */}
                <div className="mt-4 flex justify-end sm:col-span-2">
                  <Button
                    type="submit"
                    className="bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:ring-0"
                    disabled={isSubmitting}
                  >
                    {isSubmitting && (
                      <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    Enviar
                  </Button>
                </div>
              </div>
            </form>
          </Form>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactSection;
