import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { BarChart3, LogIn, LogOut, User, History, Menu, X, Coins, Crown } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, loading, signOut, isAuthenticated, credits, plan } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const getUserDisplayName = () => {
    if (user?.user_metadata?.full_name) {
      return user.user_metadata.full_name;
    }
    if (user?.email) {
      return user.email.split('@')[0];
    }
    return 'User';
  };

  const getUserInitials = () => {
    const name = getUserDisplayName();
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleSectionClick = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navigationLinks = [
    { href: '/', label: 'Analyze', active: location.pathname === '/' },
    { href: '/pricing', label: 'Pricing', active: location.pathname === '/pricing' },
  ];

  const NavLinks = ({ mobile = false, onLinkClick }: { mobile?: boolean; onLinkClick?: () => void }) => (
    <>
      {navigationLinks.map((link) => (
        <Link
          key={link.href}
          to={link.href}
          onClick={onLinkClick}
          className={cn(
            "text-sm font-medium transition-all duration-200 hover:text-foreground/80 focus-visible:outline-none",
            link.active ? "text-foreground" : "text-foreground/60",
            mobile ? 
              "block py-2 px-3 rounded-md hover:bg-accent focus-visible:bg-accent focus-visible:ring-2 focus-visible:ring-primary/20" :
              "focus-visible:text-foreground focus-visible:underline focus-visible:decoration-primary focus-visible:underline-offset-4"
          )}
        >
          {link.label}
        </Link>
      ))}
      <button
        onClick={() => {
          handleSectionClick('features');
          onLinkClick?.();
        }}
        className={cn(
          "text-sm font-medium transition-all duration-200 hover:text-foreground/80 focus-visible:outline-none text-foreground/60",
          mobile ? 
            "block py-2 px-3 rounded-md hover:bg-accent focus-visible:bg-accent focus-visible:ring-2 focus-visible:ring-primary/20 text-left" :
            "focus-visible:text-foreground focus-visible:underline focus-visible:decoration-primary focus-visible:underline-offset-4"
        )}
      >
        Features
      </button>
      <button
        onClick={() => {
          handleSectionClick('how-it-works');
          onLinkClick?.();
        }}
        className={cn(
          "text-sm font-medium transition-all duration-200 hover:text-foreground/80 focus-visible:outline-none text-foreground/60",
          mobile ? 
            "block py-2 px-3 rounded-md hover:bg-accent focus-visible:bg-accent focus-visible:ring-2 focus-visible:ring-primary/20 text-left" :
            "focus-visible:text-foreground focus-visible:underline focus-visible:decoration-primary focus-visible:underline-offset-4"
        )}
      >
        How It Works
      </button>
    </>
  );

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-black/50 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md">
            <div className="relative">
              <BarChart3 className="h-8 w-8 text-primary transition-transform group-hover:scale-110 group-focus-visible:scale-110" />
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              llmfluence
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks />
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center space-x-4">
            {loading ? (
              <div className="h-9 w-20 bg-muted animate-pulse rounded-md" />
            ) : isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="flex items-center gap-2 h-auto p-2 hover:bg-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
                  >
                    <Avatar className="h-7 w-7">
                      <AvatarImage src={user?.user_metadata?.avatar_url} />
                      <AvatarFallback className="text-xs bg-primary/10 text-primary">
                        {getUserInitials()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">
                      {getUserDisplayName()}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 backdrop-blur-sm bg-background/95">
                  <DropdownMenuItem 
                    className="flex items-center gap-2 cursor-pointer hover:bg-accent"
                    onClick={() => navigate('/pricing')}
                  >
                    <Crown className="h-4 w-4" />
                    <span className="flex-1">Plan</span>
                    <span className="font-semibold text-primary capitalize">{plan ?? 'free'}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="flex items-center gap-2 cursor-pointer hover:bg-accent"
                    onClick={() => navigate('/pricing')}
                  >
                    <Coins className="h-4 w-4" />
                    <span className="flex-1">Credits</span>
                    <span className="font-semibold text-primary">
                      {credits === -1 ? 'Unlimited' : (credits ?? 0)}
                    </span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => navigate('/account')}
                  >
                    <User className="h-4 w-4" />
                    My Account
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => navigate('/history')}
                  >
                    <History className="h-4 w-4" />
                    Analysis History
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="flex items-center gap-2 text-destructive cursor-pointer"
                    onClick={signOut}
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild variant="default" size="sm" className="shadow-sm hover:shadow-md transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-2">
                <Link to="/login">
                  <LogIn className="h-4 w-4 mr-2" />
                  Get Started
                </Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-2">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 backdrop-blur-md bg-background/95">
                <div className="flex flex-col space-y-6 pt-6">
                  {/* Mobile Logo */}
                  <Link 
                    to="/" 
                    className="flex items-center space-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-2 rounded-md"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <BarChart3 className="h-8 w-8 text-primary" />
                    <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                      llmfluence
                    </span>
                  </Link>

                  {/* Mobile Navigation */}
                  <div className="flex flex-col space-y-2">
                    <NavLinks mobile onLinkClick={() => setIsMobileMenuOpen(false)} />
                  </div>

                  {/* Mobile Auth */}
                  <div className="pt-6 border-t border-border">
                    {loading ? (
                      <div className="h-9 w-full bg-muted animate-pulse rounded-md" />
                    ) : isAuthenticated ? (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div 
                            className="flex items-center gap-3 p-3 rounded-lg bg-accent/50 cursor-pointer hover:bg-accent/70 transition-colors"
                            onClick={() => {
                              navigate('/account');
                              setIsMobileMenuOpen(false);
                            }}
                          >
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={user?.user_metadata?.avatar_url} />
                              <AvatarFallback className="text-xs bg-primary/10 text-primary">
                                {getUserInitials()}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="text-sm font-medium">
                                {getUserDisplayName()}
                              </div>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <Crown className="h-3 w-3" />
                                  <span className="capitalize">{plan ?? 'free'}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Coins className="h-3 w-3" />
                                  <span>{credits === -1 ? 'Unlimited' : (credits ?? 0)} credits</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <Button 
                            variant="outline" 
                            className="w-full justify-start"
                            onClick={() => {
                              navigate('/account');
                              setIsMobileMenuOpen(false);
                            }}
                          >
                            <User className="h-4 w-4 mr-2" />
                            My Account
                          </Button>
                          <Button 
                            variant="outline" 
                            className="w-full justify-start"
                            onClick={() => {
                              navigate('/history');
                              setIsMobileMenuOpen(false);
                            }}
                          >
                            <History className="h-4 w-4 mr-2" />
                            Analysis History
                          </Button>
                        </div>
                        <Button 
                          variant="destructive" 
                          className="w-full justify-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive/20 focus-visible:ring-offset-2"
                          onClick={() => {
                            signOut();
                            setIsMobileMenuOpen(false);
                          }}
                        >
                          <LogOut className="h-4 w-4 mr-2" />
                          Sign Out
                        </Button>
                      </div>
                    ) : (
                      <Button 
                        asChild 
                        className="w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Link to="/login">
                          <LogIn className="h-4 w-4 mr-2" />
                          Get Started
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}; 