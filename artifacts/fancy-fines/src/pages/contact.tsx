import { useState } from "react";
import { motion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { MapPin, Phone, MessageCircle, Instagram } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  service: z.string({ required_error: "Please select a service." }),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Enquiry Sent Successfully",
        description: "Thank you for reaching out. We will get back to you shortly.",
        duration: 5000,
      });
      form.reset();
    }, 1500);
  }

  return (
    <div className="pt-24 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 mt-10">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-serif mb-6"
            >
              Get in Touch
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground font-light max-w-2xl mx-auto"
            >
              We'd love to hear from you. Visit our boutique, send an enquiry, or reach out directly for appointments and queries.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 space-y-10"
            >
              <div className="bg-secondary/30 p-8 border border-border">
                <h3 className="text-2xl font-serif mb-8">Boutique Details</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0 border border-border">
                      <MapPin size={18} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Visit Us</h4>
                      <p className="text-muted-foreground font-light text-sm">
                        123 Fashion Avenue<br />
                        Style District, NY 10001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0 border border-border">
                      <Phone size={18} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Call Us</h4>
                      <a href="tel:+11234567890" className="text-muted-foreground font-light text-sm hover:text-primary transition-colors">
                        +1 (123) 456-7890
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0 border border-border">
                      <MessageCircle size={18} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">WhatsApp</h4>
                      <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-muted-foreground font-light text-sm hover:text-primary transition-colors">
                        Message us on WhatsApp
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0 border border-border">
                      <Instagram size={18} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Instagram</h4>
                      <a href="https://instagram.com/fancyfinesboutique" target="_blank" rel="noopener noreferrer" className="text-muted-foreground font-light text-sm hover:text-primary transition-colors">
                        @fancyfinesboutique
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="mt-10 pt-8 border-t border-border">
                  <h4 className="font-medium mb-2">Opening Hours</h4>
                  <div className="text-sm font-light text-muted-foreground space-y-1">
                    <div className="flex justify-between"><span>Mon - Sat:</span> <span>10:00 AM - 8:00 PM</span></div>
                    <div className="flex justify-between"><span>Sunday:</span> <span>Closed</span></div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-3 bg-card p-8 md:p-10 border border-border shadow-sm"
            >
              <h3 className="text-2xl font-serif mb-6">Send an Enquiry</h3>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Jane Doe" className="rounded-none border-border focus-visible:ring-primary focus-visible:border-primary bg-background" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 (555) 000-0000" className="rounded-none border-border focus-visible:ring-primary focus-visible:border-primary bg-background" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Service Required</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="rounded-none border-border focus:ring-primary bg-background">
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="rounded-none border-border">
                            <SelectItem value="custom_stitching">Custom Stitching</SelectItem>
                            <SelectItem value="bridal_wear">Bridal Wear Customization</SelectItem>
                            <SelectItem value="designer_suits">Designer Suits</SelectItem>
                            <SelectItem value="party_wear">Party Wear Styling</SelectItem>
                            <SelectItem value="alterations">Alterations & Fitting</SelectItem>
                            <SelectItem value="other">Other / General Enquiry</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Your Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your requirements, preferred dates, or specific styles you are looking for..." 
                            className="min-h-[150px] rounded-none border-border focus-visible:ring-primary focus-visible:border-primary bg-background resize-y" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full rounded-none h-12 uppercase tracking-widest"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Enquiry"}
                  </Button>
                </form>
              </Form>
            </motion.div>

          </div>
        </div>

      </div>
    </div>
  );
}
