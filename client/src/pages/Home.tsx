import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SectionHeader } from "@/components/SectionHeader";
import { SkillBadge } from "@/components/SkillBadge";
import { useExperiences, useProjects, useSkills, useSendMessage } from "@/hooks/use-portfolio";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { SiDotnet, SiPostgresql, SiReact, SiTypescript, SiJavascript, SiHtml5, SiCss3, SiSpringboot } from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import { Github, Linkedin, Mail, ExternalLink, Code2, Database, Layout, Download } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import type { z } from "zod";

// Mapping skills to icons
const skillIcons: Record<string, React.ReactNode> = {
  "Java": <FaJava className="text-[#5382a1]" />,
  "C#": <TbBrandCSharp className="text-[#9b4993]" />,
  ".NET": <SiDotnet className="text-[#512bd4]" />,
  "PostgreSQL": <SiPostgresql className="text-[#336791]" />,
  "React": <SiReact className="text-[#61dafb]" />,
  "TypeScript": <SiTypescript className="text-[#3178c6]" />,
  "Spring Boot": <SiSpringboot className="text-[#6db33f]" />,
  "JavaScript": <SiJavascript className="text-[#f7df1e]" />,
  "HTML5": <SiHtml5 className="text-[#e34f26]" />,
  "CSS3": <SiCss3 className="text-[#1572b6]" />,
};

export default function Home() {
  const { data: skills } = useSkills();
  const { data: experiences } = useExperiences();
  const { data: projects } = useProjects();
  const { mutate: sendMessage, isPending: isSending } = useSendMessage();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof insertMessageSchema>>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: z.infer<typeof insertMessageSchema>) => {
    sendMessage(data, {
      onSuccess: () => {
        toast({
          title: "Message Sent!",
          description: "Thanks for reaching out. I'll get back to you soon.",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Error",
          description: error.message,
        });
      },
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
                Software Engineer @ TCS
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-slate-900">
                Hi, I'm <span className="text-primary">Ayush</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
                Building scalable enterprise solutions with modern technologies. 
                Specialized in full-stack development using Java, .NET, and React.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <ScrollLink to="contact" smooth={true} duration={500} offset={-70}>
                  <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all">
                    Contact Me
                  </Button>
                </ScrollLink>
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2">
                  <Download className="mr-2 h-5 w-5" /> Download CV
                </Button>
              </div>

              <div className="mt-12 flex gap-6 text-muted-foreground">
                <a href="#" className="hover:text-primary transition-colors hover:scale-110 transform duration-200">
                  <Github className="w-8 h-8" />
                </a>
                <a href="#" className="hover:text-primary transition-colors hover:scale-110 transform duration-200">
                  <Linkedin className="w-8 h-8" />
                </a>
                <a href="mailto:ayush@example.com" className="hover:text-primary transition-colors hover:scale-110 transform duration-200">
                  <Mail className="w-8 h-8" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative w-96 h-96 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-blue-300 rounded-[2rem] rotate-6 opacity-20 blur-xl"></div>
                {/* Placeholder for professional headshot - using gradient for now */}
                <div className="absolute inset-0 bg-white rounded-[2rem] border shadow-2xl overflow-hidden flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-200">
                  <span className="text-slate-300 text-9xl font-display font-bold select-none opacity-20">A</span>
                </div>
                
                {/* Floating Tech Badges */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -top-8 -right-8 bg-white p-4 rounded-xl shadow-lg border flex items-center gap-3"
                >
                  <FaJava className="w-8 h-8 text-[#5382a1]" />
                  <span className="font-bold text-slate-700">Java Expert</span>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-8 -left-8 bg-white p-4 rounded-xl shadow-lg border flex items-center gap-3"
                >
                  <TbBrandCSharp className="w-8 h-8 text-[#9b4993]" />
                  <span className="font-bold text-slate-700">C# .NET</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="About Me" subtitle="Experienced software engineer with a passion for clean code." />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-slate-50">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Code2 className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Backend Development</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Expertise in building robust backend systems using Java Spring Boot and C# .NET Core. Focus on performance and scalability.
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-slate-50">
              <CardHeader>
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <Database className="w-6 h-6 text-indigo-600" />
                </div>
                <CardTitle>Database Design</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Proficient in SQL and database architecture. Experience with PostgreSQL, MySQL, and optimizing complex queries.
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-slate-50">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Layout className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Full Stack</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Bridging the gap between backend logic and frontend user experience using modern frameworks like React and TypeScript.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Work Experience" centered />
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
            {experiences?.map((exp, index) => (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-primary text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
                
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-xl border border-slate-100 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                    <h3 className="font-bold text-lg text-slate-900">{exp.title}</h3>
                    <time className="font-mono text-xs text-primary font-semibold bg-blue-50 px-2 py-1 rounded">{exp.period}</time>
                  </div>
                  <div className="text-primary font-medium mb-3">{exp.company}</div>
                  <p className="text-slate-600 text-sm leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}
            
            {/* Fallback if no data */}
            {!experiences?.length && (
              <div className="text-center text-muted-foreground p-8">Loading experience data...</div>
            )}
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Technical Skills" subtitle="Technologies and tools I work with daily." centered />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Grouping mock logic for display structure if generic data */}
            {['Backend', 'Frontend', 'Database', 'Tools'].map((category, idx) => (
              <motion.div 
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100"
              >
                <h3 className="text-xl font-bold mb-4 text-slate-800">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skills?.filter(s => s.category.toLowerCase() === category.toLowerCase()).map((skill) => (
                    <SkillBadge 
                      key={skill.id} 
                      name={skill.name} 
                      proficiency={skill.proficiency || 0} 
                    />
                  ))}
                  {/* Fallback mock data if DB empty for visual check */}
                  {!skills?.length && (
                    <span className="text-sm text-muted-foreground italic">Loading skills...</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Featured Projects" subtitle="Some of the key projects I've delivered." className="text-white" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full bg-slate-800 border-slate-700 text-slate-100 hover:border-primary/50 transition-colors overflow-hidden group">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</CardTitle>
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400 mb-6 min-h-[80px]">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="px-2 py-1 bg-slate-900/50 rounded text-xs font-mono text-primary border border-slate-700">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
             {!projects?.length && (
              <div className="col-span-full text-center py-12 text-slate-400">Loading projects...</div>
            )}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Get In Touch" subtitle="Have a project in mind or want to discuss opportunities?" centered />
          
          <Card className="shadow-2xl border-none">
            <CardContent className="p-8 md:p-12">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} className="h-12 bg-slate-50 border-slate-200" />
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
                            <Input placeholder="john@example.com" {...field} className="h-12 bg-slate-50 border-slate-200" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Tell me about your project..." className="min-h-[150px] bg-slate-50 border-slate-200 resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    disabled={isSending}
                    className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-700 transition-all shadow-lg hover:shadow-primary/25"
                  >
                    {isSending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-display font-bold text-white">
            Ayush<span className="text-primary">.dev</span>
          </div>
          <div className="text-sm">
            © {new Date().getFullYear()} Ayush. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors"><Github size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
