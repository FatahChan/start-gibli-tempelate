import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

import {
  Zap,
  Server,
  Route as RouteIcon,
  Shield,
  Waves,
  Sparkles,
  ArrowRight,
  Star,
  Github,
  Twitter,
  Linkedin,
  CheckCircle,
  Users,
  Globe,
  Code,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <img
                src="/tanstack-circle-logo.png"
                alt="TanStack Logo"
                className="w-8 h-8"
              />
              <span className="text-xl font-bold text-foreground">
                TanStack Start
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </a>
              <a
                href="#testimonials"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Testimonials
              </a>
              <a
                href="#docs"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Documentation
              </a>
              <Button variant="outline" size="sm">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5"></div>
        <div className="relative max-w-5xl mx-auto">
          <Badge variant="secondary" className="mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Next Generation Framework
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
            Build <span className="text-primary">Modern Apps</span>
            <br />
            with TanStack Start
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            The full-stack framework powered by TanStack Router. Build modern
            applications with server functions, streaming, and type safety.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" className="text-lg px-8 py-6">
              Get Started
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              View Documentation
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2 text-primary">
                <Users className="w-5 h-5" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground">
                10K+
              </div>
              <div className="text-sm text-muted-foreground">
                Active Developers
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2 text-primary">
                <Star className="w-5 h-5" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground">
                25K+
              </div>
              <div className="text-sm text-muted-foreground">GitHub Stars</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2 text-primary">
                <Globe className="w-5 h-5" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground">
                5K+
              </div>
              <div className="text-sm text-muted-foreground">
                Production Apps
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2 text-primary">
                <Code className="w-5 h-5" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground">
                1M+
              </div>
              <div className="text-sm text-muted-foreground">Lines of Code</div>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Features Section */}
      <section id="features" className="py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build modern, scalable applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="group hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  New
                </Badge>
              </div>
              <CardTitle className="text-xl">
                Powerful Server Functions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                Write server-side code that seamlessly integrates with your
                client components. Type-safe, secure, and simple.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Server className="w-8 h-8" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  Popular
                </Badge>
              </div>
              <CardTitle className="text-xl">
                Flexible Server Side Rendering
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                Full-document SSR, streaming, and progressive enhancement out of
                the box. Control exactly what renders where.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <RouteIcon className="w-8 h-8" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  Essential
                </Badge>
              </div>
              <CardTitle className="text-xl">API Routes</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                Build type-safe API endpoints alongside your application. No
                separate backend needed.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Shield className="w-8 h-8" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  Type Safe
                </Badge>
              </div>
              <CardTitle className="text-xl">
                Strongly Typed Everything
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                End-to-end type safety from server to client. Catch errors
                before they reach production.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Waves className="w-8 h-8" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  Advanced
                </Badge>
              </div>
              <CardTitle className="text-xl">Full Streaming Support</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                Stream data from server to client progressively. Perfect for AI
                applications and real-time updates.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Sparkles className="w-8 h-8" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  Future
                </Badge>
              </div>
              <CardTitle className="text-xl">Next Generation Ready</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                Built from the ground up for modern web applications. Deploy
                anywhere JavaScript runs.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Loved by Developers
          </h2>
          <p className="text-xl text-muted-foreground">
            See what the community is saying
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center mb-4">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <Star className="w-4 h-4 fill-primary text-primary" />
                <Star className="w-4 h-4 fill-primary text-primary" />
                <Star className="w-4 h-4 fill-primary text-primary" />
                <Star className="w-4 h-4 fill-primary text-primary" />
              </div>
              <p className="text-muted-foreground mb-6 italic">
                "TanStack Start has revolutionized how we build full-stack
                applications. The type safety is incredible."
              </p>
              <div className="flex items-center">
                <Avatar className="mr-3">
                  <AvatarImage src="/api/placeholder/40/40" />
                  <AvatarFallback>SC</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground">
                    Sarah Chen
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Senior Developer at TechCorp
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center mb-4">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <Star className="w-4 h-4 fill-primary text-primary" />
                <Star className="w-4 h-4 fill-primary text-primary" />
                <Star className="w-4 h-4 fill-primary text-primary" />
                <Star className="w-4 h-4 fill-primary text-primary" />
              </div>
              <p className="text-muted-foreground mb-6 italic">
                "The streaming capabilities and server functions make complex
                applications feel simple to build."
              </p>
              <div className="flex items-center">
                <Avatar className="mr-3">
                  <AvatarImage src="/api/placeholder/40/40" />
                  <AvatarFallback>MJ</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground">
                    Marcus Johnson
                  </div>
                  <div className="text-sm text-muted-foreground">
                    CTO at StartupXYZ
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center mb-4">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <Star className="w-4 h-4 fill-primary text-primary" />
                <Star className="w-4 h-4 fill-primary text-primary" />
                <Star className="w-4 h-4 fill-primary text-primary" />
                <Star className="w-4 h-4 fill-primary text-primary" />
              </div>
              <p className="text-muted-foreground mb-6 italic">
                "Finally, a framework that gets the balance between simplicity
                and power just right."
              </p>
              <div className="flex items-center">
                <Avatar className="mr-3">
                  <AvatarImage src="/api/placeholder/40/40" />
                  <AvatarFallback>ER</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground">
                    Elena Rodriguez
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Frontend Lead at DesignStudio
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="my-16" />

      {/* CTA Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-secondary p-1">
          <div className="relative rounded-3xl bg-background/95 backdrop-blur-sm p-12 md:p-16">
            <div className="text-center">
              <div className="mb-6">
                <Badge variant="secondary" className="mb-4">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Start Building Today
                </Badge>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Ready to Build Something
                  <span className="block text-primary">Amazing?</span>
                </h2>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Join thousands of developers who are already building the
                  future with TanStack Start. Get started in minutes, not hours.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
                <Button
                  size="lg"
                  className="text-lg px-10 py-6 h-auto shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Github className="w-5 h-5 mr-3" />
                  View on GitHub
                  <ArrowRight className="w-5 h-5 ml-3" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-10 py-6 h-auto border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <CheckCircle className="w-5 h-5 mr-3" />
                  Start Building Now
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    5 min
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Setup Time
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    100%
                  </div>
                  <div className="text-sm text-muted-foreground">Type Safe</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    Free
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Open Source
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted text-muted-foreground py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img
                  src="/tanstack-circle-logo.png"
                  alt="TanStack Logo"
                  className="w-8 h-8"
                />
                <span className="text-xl font-bold text-foreground">
                  TanStack Start
                </span>
              </div>
              <p className="text-muted-foreground">
                The framework for next generation applications.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Product</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Examples
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Templates
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Community</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Discord
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Connect</h3>
              <div className="flex space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Github className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Linkedin className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 TanStack Start. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
