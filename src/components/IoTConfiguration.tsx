import { useState } from "react";
import { Wifi, Zap, Settings, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";

export const IoTConfiguration = () => {
  const [endpoint, setEndpoint] = useState("http://192.168.1.100:8080/api/actuator");
  const [apiKey, setApiKey] = useState("");
  const [mqttBroker, setMqttBroker] = useState("mqtt://localhost:1883");
  const [topic, setTopic] = useState("solar/panel/commands");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="w-full">
          Configure IoT Endpoint
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wifi className="w-5 h-5" />
            IoT Integration Setup
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="http" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="http">HTTP API</TabsTrigger>
            <TabsTrigger value="mqtt">MQTT</TabsTrigger>
            <TabsTrigger value="websocket">WebSocket</TabsTrigger>
          </TabsList>

          <TabsContent value="http" className="space-y-6">
            <Alert>
              <CheckCircle className="w-4 h-4" />
              <AlertDescription>
                Configure HTTP endpoint for direct panel actuator control
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <div>
                <Label htmlFor="endpoint">Actuator Endpoint URL</Label>
                <Input
                  id="endpoint"
                  value={endpoint}
                  onChange={(e) => setEndpoint(e.target.value)}
                  placeholder="http://192.168.1.100:8080/api/actuator"
                />
              </div>

              <div>
                <Label htmlFor="apiKey">API Key (Optional)</Label>
                <Input
                  id="apiKey"
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Enter API key for authentication"
                />
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">Sample Payload</h4>
                <pre className="text-xs text-muted-foreground bg-background p-3 rounded">
{`POST ${endpoint}
Content-Type: application/json

{
  "azimuth": 180.5,
  "tilt": 32.1,
  "timestamp": "2024-03-15T10:30:00Z",
  "locationId": "site_001"
}`}
                </pre>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="mqtt" className="space-y-6">
            <Alert>
              <Zap className="w-4 h-4" />
              <AlertDescription>
                Connect via MQTT for real-time panel control
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <div>
                <Label htmlFor="mqttBroker">MQTT Broker URL</Label>
                <Input
                  id="mqttBroker"
                  value={mqttBroker}
                  onChange={(e) => setMqttBroker(e.target.value)}
                  placeholder="mqtt://localhost:1883"
                />
              </div>

              <div>
                <Label htmlFor="topic">Command Topic</Label>
                <Input
                  id="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="solar/panel/commands"
                />
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">Message Format</h4>
                <pre className="text-xs text-muted-foreground bg-background p-3 rounded">
{`Topic: ${topic}
Payload:
{
  "command": "adjust",
  "azimuth": 180.5,
  "tilt": 32.1,
  "timestamp": "2024-03-15T10:30:00Z"
}`}
                </pre>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="websocket" className="space-y-6">
            <Alert>
              <Settings className="w-4 h-4" />
              <AlertDescription>
                WebSocket connection for bi-directional communication
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <div>
                <Label htmlFor="wsEndpoint">WebSocket URL</Label>
                <Input
                  id="wsEndpoint"
                  placeholder="ws://192.168.1.100:8080/solar-control"
                />
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">Connection Protocol</h4>
                <div className="text-xs text-muted-foreground space-y-2">
                  <p><strong>Connect:</strong> ws://your-device/solar-control</p>
                  <p><strong>Send:</strong> JSON commands for panel adjustment</p>
                  <p><strong>Receive:</strong> Status updates and confirmations</p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex gap-3 pt-4">
          <Button className="flex-1">Test Connection</Button>
          <Button variant="outline" className="flex-1">Save Configuration</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};