import { useState } from "react";
import { Settings, Map, Bell, Database, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export const SettingsMenu = () => {
  const [notifications, setNotifications] = useState(false);
  const [autoSave, setAutoSave] = useState(true);
  const { theme, setTheme } = useTheme();
  const isDarkMode = theme === "dark";

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="hover:bg-accent">
          <Settings className="w-4 h-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-6 bg-background border border-border shadow-strong" align="end">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Settings</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">Notifications</p>
                  <p className="text-xs text-muted-foreground">Get alerts for optimal tracking times</p>
                </div>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {isDarkMode ? <Moon className="w-4 h-4 text-muted-foreground" /> : <Sun className="w-4 h-4 text-muted-foreground" />}
                <div>
                  <p className="text-sm font-medium text-foreground">Dark Mode</p>
                  <p className="text-xs text-muted-foreground">Toggle dark/light theme</p>
                </div>
              </div>
              <Switch checked={isDarkMode} onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")} />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Database className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">Auto-save Locations</p>
                  <p className="text-xs text-muted-foreground">Automatically save tracking data</p>
                </div>
              </div>
              <Switch checked={autoSave} onCheckedChange={setAutoSave} />
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <Button variant="outline" size="sm" className="w-full justify-start">
              <Map className="w-4 h-4 mr-2" />
              Map Preferences
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start">
              <Database className="w-4 h-4 mr-2" />
              Clear All Data
            </Button>
          </div>

          <Separator />

          <div className="text-xs text-muted-foreground">
            <p className="mb-1">Solar SunTracker v1.0</p>
            <p>Data stored locally on your device</p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};