"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  useResponsive, 
  useResponsiveGrid, 
  useResponsiveForm, 
  useTouchFriendly, 
  useResponsiveTypography,
  useResponsiveSpacing,
  useResponsiveImages,
  useResponsivePerformance,
  getResponsiveClasses
} from "@/hooks/use-responsive-utils"
import { 
  Smartphone, 
  Tablet, 
  Monitor, 
  Hand, 
  Image, 
  Zap,
  Grid,
  FormInput,
  Type,
  Ruler
} from "lucide-react"

export function ResponsiveDemo() {
  // All responsive hooks
  const responsive = useResponsive()
  const gridConfig = useResponsiveGrid()
  const formConfig = useResponsiveForm()
  const touchConfig = useTouchFriendly()
  const typography = useResponsiveTypography()
  const spacing = useResponsiveSpacing()
  const imageConfig = useResponsiveImages()
  const performance = useResponsivePerformance()

  // Demo data
  const demoProperties = [
    { id: 1, title: "Modern Apartment", price: "₹25,00,000", type: "Residential" },
    { id: 2, title: "Commercial Space", price: "₹50,00,000", type: "Commercial" },
    { id: 3, title: "Agricultural Land", price: "₹15,00,000", type: "Agricultural" },
  ]

  return (
    <div className="p-4 space-y-8">
      {/* Device Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {responsive.isMobile && <Smartphone className="h-5 w-5" />}
            {responsive.isTablet && <Tablet className="h-5 w-5" />}
            {responsive.isDesktop && <Monitor className="h-5 w-5" />}
            Device Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <Badge variant="outline">Device Type</Badge>
              <p className="text-sm mt-1 capitalize">{responsive.deviceType}</p>
            </div>
            <div>
              <Badge variant="outline">Screen Size</Badge>
              <p className="text-sm mt-1">{responsive.screenSize}</p>
            </div>
            <div>
              <Badge variant="outline">Resolution</Badge>
              <p className="text-sm mt-1">{responsive.width} × {responsive.height}</p>
            </div>
            <div>
              <Badge variant="outline">Orientation</Badge>
              <p className="text-sm mt-1">{responsive.isLandscape ? 'Landscape' : 'Portrait'}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Touch-Friendly Demo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hand className="h-5 w-5" />
            Touch-Friendly Interactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <Button 
                style={{ minHeight: touchConfig.touchTargetSize }}
                className={touchConfig.className}
              >
                Touch Button ({touchConfig.touchTargetSize})
              </Button>
              <Button 
                variant="outline"
                style={{ minHeight: touchConfig.touchTargetSize }}
                className={touchConfig.className}
              >
                Outline Button
              </Button>
            </div>
            <div className="text-sm text-muted-foreground">
              <p>Touch Device: {touchConfig.isTouchDevice ? 'Yes' : 'No'}</p>
              <p>Touch Spacing: {touchConfig.touchSpacing}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Responsive Grid Demo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Grid className="h-5 w-5" />
            Responsive Grid Layout
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className={gridConfig.className}>
            {demoProperties.map((property) => (
              <Card key={property.id} className="p-4">
                <CardContent className="p-0">
                  <h3 className="font-semibold">{property.title}</h3>
                  <p className="text-green-600 font-bold">{property.price}</p>
                  <Badge variant="secondary">{property.type}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-4 text-sm text-muted-foreground">
            <p>Columns: {gridConfig.columns}</p>
            <p>Gap: {gridConfig.gap}</p>
            <p>Padding: {gridConfig.padding}</p>
          </div>
        </CardContent>
      </Card>

      {/* Responsive Typography Demo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Type className="h-5 w-5" />
            Responsive Typography
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <h1 className={typography.h1}>Heading 1 - {typography.h1}</h1>
            <h2 className={typography.h2}>Heading 2 - {typography.h2}</h2>
            <h3 className={typography.h3}>Heading 3 - {typography.h3}</h3>
            <p className={typography.body}>
              Body text - {typography.body}. This demonstrates how typography scales across different screen sizes.
            </p>
            <p className={typography.caption}>
              Caption text - {typography.caption}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Responsive Form Demo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FormInput className="h-5 w-5" />
            Responsive Form Layout
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form className={formConfig.className}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full p-2 border rounded-md"
                  style={{ minHeight: touchConfig.touchTargetSize }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full p-2 border rounded-md"
                  style={{ minHeight: touchConfig.touchTargetSize }}
                />
              </div>
              <Button 
                type="submit" 
                size={formConfig.buttonSize as any}
                style={{ minHeight: touchConfig.touchTargetSize }}
              >
                Submit Form
              </Button>
            </div>
          </form>
          <div className="mt-4 text-sm text-muted-foreground">
            <p>Layout: {formConfig.layout}</p>
            <p>Button Size: {formConfig.buttonSize}</p>
            <p>Spacing: {formConfig.spacing}</p>
          </div>
        </CardContent>
      </Card>

      {/* Responsive Spacing Demo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ruler className="h-5 w-5" />
            Responsive Spacing
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div style={{ padding: spacing.xs }} className="bg-blue-100 rounded">
              <p className="text-sm">Extra Small Spacing: {spacing.xs}</p>
            </div>
            <div style={{ padding: spacing.sm }} className="bg-green-100 rounded">
              <p className="text-sm">Small Spacing: {spacing.sm}</p>
            </div>
            <div style={{ padding: spacing.md }} className="bg-yellow-100 rounded">
              <p className="text-sm">Medium Spacing: {spacing.md}</p>
            </div>
            <div style={{ padding: spacing.lg }} className="bg-red-100 rounded">
              <p className="text-sm">Large Spacing: {spacing.lg}</p>
            </div>
            <div style={{ padding: spacing.xl }} className="bg-purple-100 rounded">
              <p className="text-sm">Extra Large Spacing: {spacing.xl}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Image Configuration Demo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Image className="h-5 w-5" />
            Responsive Image Configuration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p><strong>Quality:</strong> {imageConfig.quality}%</p>
            <p><strong>Format:</strong> {imageConfig.format}</p>
            <p><strong>Sizes:</strong> {imageConfig.sizes}</p>
            <p><strong>Aspect Ratio:</strong> {imageConfig.aspectRatio}</p>
          </div>
        </CardContent>
      </Card>

      {/* Performance Configuration Demo */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Performance Configuration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Badge variant={performance.lazyLoadImages ? "default" : "secondary"}>
                Lazy Load Images: {performance.lazyLoadImages ? "On" : "Off"}
              </Badge>
            </div>
            <div>
              <Badge variant={performance.reduceAnimations ? "default" : "secondary"}>
                Reduce Animations: {performance.reduceAnimations ? "On" : "Off"}
              </Badge>
            </div>
            <div>
              <Badge variant={performance.optimizeImages ? "default" : "secondary"}>
                Optimize Images: {performance.optimizeImages ? "On" : "Off"}
              </Badge>
            </div>
            <div>
              <Badge variant={performance.preloadCritical ? "default" : "secondary"}>
                Preload Critical: {performance.preloadCritical ? "On" : "Off"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Responsive Classes Demo */}
      <Card>
        <CardHeader>
          <CardTitle>Responsive Classes Utility</CardTitle>
        </CardHeader>
        <CardContent>
          <div className={getResponsiveClasses(
            "p-4 border rounded",
            "bg-red-100 text-red-800", // mobile
            "bg-yellow-100 text-yellow-800", // tablet
            "bg-green-100 text-green-800" // desktop
          )}>
            <p>This card changes color based on device type:</p>
            <ul className="mt-2 text-sm">
              <li>• Mobile: Red background</li>
              <li>• Tablet: Yellow background</li>
              <li>• Desktop: Green background</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 