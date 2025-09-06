"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import emailJs from "@emailjs/browser";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "../_hooks/use-toast";
import { CircleCheck, CircleXIcon, Loader2Icon } from "lucide-react";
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
      const templateParams = {
        from_name: data.username,
        email: data.email,
        service: data.service,
        message: data.message,
      };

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

      console.log(data);
      form.reset();
    } catch (error) {
      console.log(error);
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
    <div id="contact" className="w-full">
      <h1 className="mb-8 text-center text-4xl font-bold">
        Entre em <span style={{ color: "#3679F5" }}>contato</span>
      </h1>

      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
        {/* Coluna da esquerda - mt-40 para descer */}
        <motion.div
          className="mt-40 flex flex-col gap-4 md:col-span-1"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-lg font-semibold md:max-w-[500px] lg:text-3xl">
            Vamos conversar sobre
            <span className="pl-2 text-blue-600">seus próximos projetos</span>
          </h3>

          <p className="font-semibold md:text-sm">
            Pronto para transformar seus próximos projetos em realidade? Vamos
            conversar e criar algo incrível juntos!
          </p>

          <div className="flex flex-col gap-4 p-2 lg:gap-6">
            <span className="text-muted-foreground flex gap-2 text-sm">
              <CircleCheck
                size={20}
                className="rounded-full border border-green-600 p-1 text-green-600"
              />
              <p>Desempenho e Velocidade Otimizados</p>
            </span>
            <span className="text-muted-foreground flex gap-2 text-sm">
              <CircleCheck
                size={20}
                className="rounded-full border border-green-600 p-1 text-green-600"
              />
              <p>Design Profissional e Personalizado</p>
            </span>
            <span className="text-muted-foreground flex gap-2 text-sm">
              <CircleCheck
                size={20}
                className="rounded-full border border-green-600 p-1 text-green-600"
              />
              <p>Experiência de Usuário</p>
            </span>
            <span className="text-muted-foreground flex gap-2 text-sm">
              <CircleCheck
                size={20}
                className="rounded-full border border-green-600 p-1 text-green-600"
              />
              <p>Cumprimento de Prazos</p>
            </span>
          </div>
        </motion.div>

        {/* Formulário - mt-40 para descer */}
        <motion.div
          className="mt-40 md:col-span-2"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex h-full flex-col justify-between gap-4"
            >
              <div className="grid gap-4 md:grid-cols-2">
                {/* Nome */}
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

                {/* Email */}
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

                {/* Telefone */}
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

                {/* Serviço */}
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
                          {SERVICE_DATA.map((service: Service) => (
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

                {/* Mensagem */}
                <div className="-mt-2 md:col-span-2">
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

                {/* Botão */}
                <div className="flex justify-end md:col-span-2">
                  <Button
                    type="submit"
                    className="bg-[#1192FC] px-4 py-2 text-white hover:bg-[#1192FC] hover:text-white focus-visible:ring-0"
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
