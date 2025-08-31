import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-auto">
      <div className="container px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">MomBlog</h3>
            <p className="text-sm text-muted-foreground">
              Supporting mothers through every step of their journey with helpful articles and community.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Topics</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/?tag=pregnancy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Pregnancy
                </Link>
              </li>
              <li>
                <Link href="/?tag=postpartum" className="text-muted-foreground hover:text-foreground transition-colors">
                  Postpartum
                </Link>
              </li>
              <li>
                <Link href="/?tag=newborn" className="text-muted-foreground hover:text-foreground transition-colors">
                  Newborn Care
                </Link>
              </li>
              <li>
                <Link href="/?tag=nutrition" className="text-muted-foreground hover:text-foreground transition-colors">
                  Nutrition
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Connect</h4>
            <p className="text-sm text-muted-foreground">
              Join our community of mothers sharing experiences and support.
            </p>
            <p className="text-sm text-muted-foreground">Email: hello@momblog.com</p>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center">
          <p className="text-sm text-muted-foreground">© 2024 MomBlog. Made with love for mothers everywhere.</p>
        </div>
      </div>
    </footer>
  )
}
