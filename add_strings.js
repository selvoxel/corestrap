const fs = require('fs');

const filePath = 'C:/Users/shaur/corestrap/Bloxstrap/Resources/Strings.resx';
let content = fs.readFileSync(filePath, 'utf8');

const newKeys = `  <!-- FastFlags Page - Categories -->
  <data name="Menu.FastFlags.Presets.Categories.Network" xml:space="preserve">
    <value>Network</value>
  </data>
  <data name="Menu.FastFlags.Presets.Categories.Physics" xml:space="preserve">
    <value>Physics</value>
  </data>
  <data name="Menu.FastFlags.Presets.Categories.Logging" xml:space="preserve">
    <value>Logging and Debug</value>
  </data>
  <data name="Menu.FastFlags.Presets.Categories.Memory" xml:space="preserve">
    <value>Memory Limits</value>
  </data>
  <data name="Menu.FastFlags.Presets.Categories.Gameplay" xml:space="preserve">
    <value>Gameplay and UI</value>
  </data>
  <!-- FastFlags Rendering Presets -->
  <data name="Menu.FastFlags.Presets.FutureIsNow.Title" xml:space="preserve">
    <value>Future Is Now</value>
  </data>
  <data name="Menu.FastFlags.Presets.FutureIsNow.Description" xml:space="preserve">
    <value>Enables advanced rendering features that are typically hidden.</value>
  </data>
  <data name="Menu.FastFlags.Presets.DisablePostProcessing.Title" xml:space="preserve">
    <value>Disable Post Processing</value>
  </data>
  <data name="Menu.FastFlags.Presets.DisablePostProcessing.Description" xml:space="preserve">
    <value>Disables bloom, lens flares, and other post-processing effects.</value>
  </data>
  <data name="Menu.FastFlags.Presets.DisableShadows.Title" xml:space="preserve">
    <value>Disable Shadows</value>
  </data>
  <data name="Menu.FastFlags.Presets.DisableShadows.Description" xml:space="preserve">
    <value>Disables all shadow rendering for better performance.</value>
  </data>
  <data name="Menu.FastFlags.Presets.DisableLighting.Title" xml:space="preserve">
    <value>Disable Advanced Lighting</value>
  </data>
  <data name="Menu.FastFlags.Presets.DisableLighting.Description" xml:space="preserve">
    <value>Disables advanced lighting calculations for better performance.</value>
  </data>
  <data name="Menu.FastFlags.Presets.ForceHighQuality.Title" xml:space="preserve">
    <value>Force High Quality Rendering</value>
  </data>
  <data name="Menu.FastFlags.Presets.ForceHighQuality.Description" xml:space="preserve">
    <value>Enforces highest quality rendering settings regardless of device performance.</value>
  </data>
  <data name="Menu.FastFlags.Presets.DisableVSync.Title" xml:space="preserve">
    <value>Disable V-Sync</value>
  </data>
  <data name="Menu.FastFlags.Presets.DisableVSync.Description" xml:space="preserve">
    <value>Disables vertical sync for potentially higher frame rates (may cause screen tearing).</value>
  </data>
  <data name="Menu.FastFlags.Presets.MaxFPS.Title" xml:space="preserve">
    <value>Max FPS</value>
  </data>
  <data name="Menu.FastFlags.Presets.MaxFPS.Description" xml:space="preserve">
    <value>Sets the maximum frame rate. Set to 0 for unlimited.</value>
  </data>
  <!-- FastFlags Network Presets -->
  <data name="Menu.FastFlags.Presets.HttpThrottle.Title" xml:space="preserve">
    <value>HTTP Requests Per Second</value>
  </data>
  <data name="Menu.FastFlags.Presets.HttpThrottle.Description" xml:space="preserve">
    <value>Maximum HTTP requests per second. Set to 0 for unlimited.</value>
  </data>
  <data name="Menu.FastFlags.Presets.WebSocketBuffer.Title" xml:space="preserve">
    <value>WebSocket Buffer Size</value>
  </data>
  <data name="Menu.FastFlags.Presets.WebSocketBuffer.Description" xml:space="preserve">
    <value>WebSocket receive buffer size in bytes. Set to 0 to use default.</value>
  </data>
  <data name="Menu.FastFlags.Presets.ConnectionTimeout.Title" xml:space="preserve">
    <value>Connection Timeout</value>
  </data>
  <data name="Menu.FastFlags.Presets.ConnectionTimeout.Description" xml:space="preserve">
    <value>Network connection timeout in seconds. Set to 0 for default.</value>
  </data>
  <!-- FastFlags Physics Presets -->
  <data name="Menu.FastFlags.Presets.Gravity.Title" xml:space="preserve">
    <value>Gravity</value>
  </data>
  <data name="Menu.FastFlags.Presets.Gravity.Description" xml:space="preserve">
    <value>Custom gravity value. Set to 0 for Roblox default (196.2).</value>
  </data>
  <data name="Menu.FastFlags.Presets.SolverIterations.Title" xml:space="preserve">
    <value>Solver Iterations</value>
  </data>
  <data name="Menu.FastFlags.Presets.SolverIterations.Description" xml:space="preserve">
    <value>Number of solver iterations per frame. Higher values = more accurate physics.</value>
  </data>
  <data name="Menu.FastFlags.Presets.SleepThreshold.Title" xml:space="preserve">
    <value>Sleep Threshold</value>
  </data>
  <data name="Menu.FastFlags.Presets.SleepThreshold.Description" xml:space="preserve">
    <value>Objects below this velocity will be put to sleep for performance.</value>
  </data>
  <!-- FastFlags Logging Presets -->
  <data name="Menu.FastFlags.Presets.EnableDebugLogs.Title" xml:space="preserve">
    <value>Enable Debug Logs</value>
  </data>
  <data name="Menu.FastFlags.Presets.EnableDebugLogs.Description" xml:space="preserve">
    <value>Enables verbose debug logging for troubleshooting.</value>
  </data>
  <data name="Menu.FastFlags.Presets.LogLevel.Title" xml:space="preserve">
    <value>Log Level</value>
  </data>
  <data name="Menu.FastFlags.Presets.LogLevel.Description" xml:space="preserve">
    <value>Error, Warning, Info, or Debug.</value>
  </data>
  <data name="Menu.FastFlags.Presets.NetworkLogs.Title" xml:space="preserve">
    <value>Network Logs</value>
  </data>
  <data name="Menu.FastFlags.Presets.NetworkLogs.Description" xml:space="preserve">
    <value>Enable or disable network traffic logging (0=Off, 5=Normal, 10=Verbose).</value>
  </data>
  <data name="Menu.FastFlags.Presets.ScriptLogs.Title" xml:space="preserve">
    <value>Script Logs</value>
  </data>
  <data name="Menu.FastFlags.Presets.ScriptLogs.Description" xml:space="preserve">
    <value>Enable or disable script error logging (0=Off, 5=Normal, 10=Verbose).</value>
  </data>
  <data name="Menu.FastFlags.Presets.RenderLogs.Title" xml:space="preserve">
    <value>Render Logs</value>
  </data>
  <data name="Menu.FastFlags.Presets.RenderLogs.Description" xml:space="preserve">
    <value>Enable or disable render statistics logging (0=Off, 5=Normal, 10=Verbose).</value>
  </data>
  <!-- FastFlags Memory Presets -->
  <data name="Menu.FastFlags.Presets.TextureMemoryLimit.Title" xml:space="preserve">
    <value>Texture Memory Limit</value>
  </data>
  <data name="Menu.FastFlags.Presets.TextureMemoryLimit.Description" xml:space="preserve">
    <value>Texture memory limit in MB. Set to 0 for automatic.</value>
  </data>
  <data name="Menu.FastFlags.Presets.MeshMemoryLimit.Title" xml:space="preserve">
    <value>Mesh Memory Limit</value>
  </data>
  <data name="Menu.FastFlags.Presets.MeshMemoryLimit.Description" xml:space="preserve">
    <value>Mesh memory limit in MB. Set to 0 for automatic.</value>
  </data>
  <data name="Menu.FastFlags.Presets.MaxMemory.Title" xml:space="preserve">
    <value>Max Memory</value>
  </data>
  <data name="Menu.FastFlags.Presets.MaxMemory.Description" xml:space="preserve">
    <value>Total memory limit in MB. Set to 0 for automatic.</value>
  </data>
  <!-- FastFlags Gameplay Presets -->
  <data name="Menu.FastFlags.Presets.ChatEnabled.Title" xml:space="preserve">
    <value>Chat Enabled</value>
  </data>
  <data name="Menu.FastFlags.Presets.ChatEnabled.Description" xml:space="preserve">
    <value>Enable or disable in-game chat.</value>
  </data>
  <data name="Menu.FastFlags.Presets.ChatBubbleEnabled.Title" xml:space="preserve">
    <value>Chat Bubbles Enabled</value>
  </data>
  <data name="Menu.FastFlags.Presets.ChatBubbleEnabled.Description" xml:space="preserve">
    <value>Enable or disable chat bubble display above players.</value>
  </data>
  <data name="Menu.FastFlags.Presets.LoadingScreenEnabled.Title" xml:space="preserve">
    <value>Loading Screen Enabled</value>
  </data>
  <data name="Menu.FastFlags.Presets.LoadingScreenEnabled.Description" xml:space="preserve">
    <value>Enable or disable the loading screen.</value>
  </data>
  <data name="Menu.FastFlags.Presets.CoreGuiEnabled.Title" xml:space="preserve">
    <value>Core GUI Enabled</value>
  </data>
  <data name="Menu.FastFlags.Presets.CoreGuiEnabled.Description" xml:space="preserve">
    <value>Enable or disable the core graphical user interface elements.</value>
  </data>
  <data name="Menu.FastFlags.Presets.TopBarEnabled.Title" xml:space="preserve">
    <value>Top Bar Enabled</value>
  </data>
  <data name="Menu.FastFlags.Presets.TopBarEnabled.Description" xml:space="preserve">
    <value>Enable or disable the top bar in the game.</value>
  </data>
  <!-- FastFlag Editor Additional Strings -->
  <data name="Menu.FastFlagEditor.ImportFromFile" xml:space="preserve">
    <value>Import from file</value>
  </data>
`;

const newContent = content.replace('</root>', newKeys + '</root>');
fs.writeFileSync(filePath, newContent);
console.log('Added strings successfully');