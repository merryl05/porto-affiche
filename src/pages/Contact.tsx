import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import PortfolioHeader from "@/components/PortfolioHeader";
import PortfolioFooter from "@/components/PortfolioFooter";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().trim().min(1, { message: "Le nom est requis" }).max(100),
  email: z.string().trim().email({ message: "Adresse email invalide" }).max(255),
  message: z.string().trim().min(1, { message: "Le message est requis" }).max(1000),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    
    // Redirect to WhatsApp with the message
    const whatsappMessage = encodeURIComponent(
      `Bonjour, je suis ${data.name} (${data.email}).\n\n${data.message}`
    );
    window.open(`https://wa.me/22893512256?text=${whatsappMessage}`, '_blank');
    
    toast({
      title: "Redirection vers WhatsApp",
      description: "Votre message a été préparé. Envoyez-le via WhatsApp.",
    });
    form.reset();
    setIsSubmitting(false);
  };

  return (
    <>
      <SEO
        title="Contact - CivilArchDesign"
        description="Contactez CivilArchDesign pour vos projets de design graphique, affiches publicitaires et identité visuelle."
        canonicalUrl="/contact"
      />

      <PortfolioHeader activeCategory="" />
      
      <main className="min-h-screen">
        <section className="max-w-[1600px] mx-auto px-3 md:px-5 pt-20 pb-12 md:pt-24 md:pb-16">
          <div className="text-center space-y-4 mb-12">
            <p className="text-[10px] uppercase tracking-widest text-primary font-inter font-bold">
              DEMANDE DE DEVIS
            </p>
            <h1 className="font-playfair text-4xl md:text-5xl text-foreground">
              Contact
            </h1>
            <p className="text-foreground/80 text-sm leading-relaxed max-w-xl mx-auto">
              Pour vos projets de design graphique et affiches publicitaires.
              Remplissez le formulaire ci-dessous, vous serez redirigé vers WhatsApp.
            </p>
          </div>

          <div className="max-w-xl mx-auto">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm uppercase tracking-wider text-foreground/70 font-inter">
                        Nom *
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Votre nom" 
                          className="border-0 border-b border-foreground/20 rounded-none bg-transparent text-foreground px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors"
                          {...field} 
                        />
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
                      <FormLabel className="text-sm uppercase tracking-wider text-foreground/70 font-inter">
                        Email *
                      </FormLabel>
                      <FormControl>
                        <Input 
                          type="email" 
                          placeholder="votre@email.com" 
                          className="border-0 border-b border-foreground/20 rounded-none bg-transparent text-foreground px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm uppercase tracking-wider text-foreground/70 font-inter">
                        Message *
                      </FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Décrivez votre projet..." 
                          className="border-0 border-b border-foreground/20 rounded-none bg-transparent text-foreground min-h-[150px] px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors resize-none"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="pt-4 text-center">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto px-12 py-6 text-sm uppercase tracking-widest font-inter bg-primary text-primary-foreground hover:opacity-90 transition-all"
                  >
                    {isSubmitting ? "Envoi..." : "Envoyer via WhatsApp"}
                  </Button>
                </div>
              </form>
            </Form>

            <div className="mt-12 text-center space-y-3">
              <p className="text-sm text-muted-foreground">Ou contactez-moi directement :</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
                <a href="https://wa.me/22893512256" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-inter">
                  WhatsApp: 93 51 22 56
                </a>
                <a href="mailto:merrylwallisso@gmail.com" className="text-primary hover:underline font-inter">
                  merrylwallisso@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PortfolioFooter />
    </>
  );
};

export default Contact;
