using System.Windows;
using System.Windows.Input;

using CommunityToolkit.Mvvm.Input;

using Bloxstrap.Enums.FlagPresets;

namespace Bloxstrap.UI.ViewModels.Settings
{
    public class FastFlagsViewModel : NotifyPropertyChangedViewModel
    {
        private Dictionary<string, object>? _preResetFlags;

        public event EventHandler? RequestPageReloadEvent;
        
        public event EventHandler? OpenFlagEditorEvent;

        private void OpenFastFlagEditor() => OpenFlagEditorEvent?.Invoke(this, EventArgs.Empty);

        public ICommand OpenFastFlagEditorCommand => new RelayCommand(OpenFastFlagEditor);

        public Visibility CanShowFastFlagEditor => Visibility.Visible;

        public bool UseFastFlagManager
        {
            get => App.Settings.Prop.UseFastFlagManager;
            set => App.Settings.Prop.UseFastFlagManager = value;
        }

        public IReadOnlyDictionary<MSAAMode, string?> MSAALevels => FastFlagManager.MSAAModes;

        public MSAAMode SelectedMSAALevel
        {
            get => MSAALevels.FirstOrDefault(x => x.Value == App.FastFlags.GetPreset("Rendering.MSAA")).Key;
            set => App.FastFlags.SetPreset("Rendering.MSAA", MSAALevels[value]);
        }

        public bool FixDisplayScaling
        {
            get => App.FastFlags.GetPreset("Rendering.DisableScaling") == "True";
            set => App.FastFlags.SetPreset("Rendering.DisableScaling", value ? "True" : null);
        }

        public IReadOnlyDictionary<TextureQuality, string?> TextureQualities => FastFlagManager.TextureQualityLevels;

        public TextureQuality SelectedTextureQuality
        {
            get => TextureQualities.Where(x => x.Value == App.FastFlags.GetPreset("Rendering.TextureQuality.Level")).FirstOrDefault().Key;
            set
            {
                if (value == TextureQuality.Default)
                {
                    App.FastFlags.SetPreset("Rendering.TextureQuality", null);
                }
                else
                {
                    App.FastFlags.SetPreset("Rendering.TextureQuality.OverrideEnabled", "True");
                    App.FastFlags.SetPreset("Rendering.TextureQuality.Level", TextureQualities[value]);
                }
            }
        }

        // Rendering presets
        public bool FutureIsNow
        {
            get => App.FastFlags.GetPreset("Rendering.FutureIsNow") == "True";
            set => App.FastFlags.SetPreset("Rendering.FutureIsNow", value ? "True" : null);
        }

        public bool DisablePostProcessing
        {
            get => App.FastFlags.GetPreset("Rendering.DisablePostProcessing") == "True";
            set => App.FastFlags.SetPreset("Rendering.DisablePostProcessing", value ? "True" : null);
        }

        public bool DisableShadows
        {
            get => App.FastFlags.GetPreset("Rendering.DisableShadows") == "True";
            set => App.FastFlags.SetPreset("Rendering.DisableShadows", value ? "True" : null);
        }

        public bool DisableLighting
        {
            get => App.FastFlags.GetPreset("Rendering.DisableLighting") == "True";
            set => App.FastFlags.SetPreset("Rendering.DisableLighting", value ? "True" : null);
        }

        public bool ForceHighQuality
        {
            get => App.FastFlags.GetPreset("Rendering.ForceHighQuality") == "True";
            set => App.FastFlags.SetPreset("Rendering.ForceHighQuality", value ? "True" : null);
        }

        public bool DisableVSync
        {
            get => App.FastFlags.GetPreset("Rendering.DisableVSync") == "True";
            set => App.FastFlags.SetPreset("Rendering.DisableVSync", value ? "True" : null);
        }

        public int MaxFPS
        {
            get => int.TryParse(App.FastFlags.GetPreset("Rendering.MaxFPS"), out var val) ? val : 0;
            set => App.FastFlags.SetPreset("Rendering.MaxFPS", value > 0 ? value.ToString() : null);
        }

        // Network presets
        public int HttpThrottle
        {
            get => int.TryParse(App.FastFlags.GetPreset("Network.HttpThrottle"), out var val) ? val : 0;
            set => App.FastFlags.SetPreset("Network.HttpThrottle", value > 0 ? value.ToString() : null);
        }

        public int WebSocketBuffer
        {
            get => int.TryParse(App.FastFlags.GetPreset("Network.WebSocketBuffer"), out var val) ? val : 0;
            set => App.FastFlags.SetPreset("Network.WebSocketBuffer", value > 0 ? value.ToString() : null);
        }

        public int ConnectionTimeout
        {
            get => int.TryParse(App.FastFlags.GetPreset("Network.ConnectionTimeout"), out var val) ? val : 0;
            set => App.FastFlags.SetPreset("Network.ConnectionTimeout", value > 0 ? value.ToString() : null);
        }

        // Physics presets
        public int Gravity
        {
            get => int.TryParse(App.FastFlags.GetPreset("Physics.Gravity"), out var val) ? val : 0;
            set => App.FastFlags.SetPreset("Physics.Gravity", value > 0 ? value.ToString() : null);
        }

        public int SolverIterations
        {
            get => int.TryParse(App.FastFlags.GetPreset("Physics.SolverIterations"), out var val) ? val : 0;
            set => App.FastFlags.SetPreset("Physics.SolverIterations", value > 0 ? value.ToString() : null);
        }

        public int SleepThreshold
        {
            get => int.TryParse(App.FastFlags.GetPreset("Physics.SleepThreshold"), out var val) ? val : 0;
            set => App.FastFlags.SetPreset("Physics.SleepThreshold", value > 0 ? value.ToString() : null);
        }

        // Logging presets
        public bool EnableDebugLogs
        {
            get => App.FastFlags.GetPreset("Logging.EnableDebugLogs") == "True";
            set => App.FastFlags.SetPreset("Logging.EnableDebugLogs", value ? "True" : null);
        }

        public string LogLevel
        {
            get => App.FastFlags.GetPreset("Logging.LogLevel") ?? "";
            set => App.FastFlags.SetPreset("Logging.LogLevel", string.IsNullOrWhiteSpace(value) ? null : value);
        }

        public bool NetworkLogs
        {
            get => App.FastFlags.GetPreset("Logging.NetworkLogs") == "True";
            set => App.FastFlags.SetPreset("Logging.NetworkLogs", value ? "True" : null);
        }

        public bool ScriptLogs
        {
            get => App.FastFlags.GetPreset("Logging.ScriptLogs") == "True";
            set => App.FastFlags.SetPreset("Logging.ScriptLogs", value ? "True" : null);
        }

        public bool RenderLogs
        {
            get => App.FastFlags.GetPreset("Logging.RenderLogs") == "True";
            set => App.FastFlags.SetPreset("Logging.RenderLogs", value ? "True" : null);
        }

        // Memory presets
        public int TextureMemoryLimit
        {
            get => int.TryParse(App.FastFlags.GetPreset("Memory.TextureMemoryLimit"), out var val) ? val : 0;
            set => App.FastFlags.SetPreset("Memory.TextureMemoryLimit", value > 0 ? value.ToString() : null);
        }

        public int MeshMemoryLimit
        {
            get => int.TryParse(App.FastFlags.GetPreset("Memory.MeshMemoryLimit"), out var val) ? val : 0;
            set => App.FastFlags.SetPreset("Memory.MeshMemoryLimit", value > 0 ? value.ToString() : null);
        }

        public int MaxMemory
        {
            get => int.TryParse(App.FastFlags.GetPreset("Memory.MaxMemory"), out var val) ? val : 0;
            set => App.FastFlags.SetPreset("Memory.MaxMemory", value > 0 ? value.ToString() : null);
        }

        // Gameplay presets
        public bool ChatEnabled
        {
            get => App.FastFlags.GetPreset("Gameplay.ChatEnabled") == "True";
            set => App.FastFlags.SetPreset("Gameplay.ChatEnabled", value ? "True" : null);
        }

        public bool ChatBubbleEnabled
        {
            get => App.FastFlags.GetPreset("Gameplay.ChatBubbleEnabled") == "True";
            set => App.FastFlags.SetPreset("Gameplay.ChatBubbleEnabled", value ? "True" : null);
        }

        public bool LoadingScreenEnabled
        {
            get => App.FastFlags.GetPreset("Gameplay.LoadingScreenEnabled") == "True";
            set => App.FastFlags.SetPreset("Gameplay.LoadingScreenEnabled", value ? "True" : null);
        }

        public bool CoreGuiEnabled
        {
            get => App.FastFlags.GetPreset("Gameplay.CoreGuiEnabled") == "True";
            set => App.FastFlags.SetPreset("Gameplay.CoreGuiEnabled", value ? "True" : null);
        }

        public bool TopBarEnabled
        {
            get => App.FastFlags.GetPreset("Gameplay.TopBarEnabled") == "True";
            set => App.FastFlags.SetPreset("Gameplay.TopBarEnabled", value ? "True" : null);
        }

        public bool ResetConfiguration
        {
            get => _preResetFlags is not null;

            set
            {
                if (value)
                {
                    _preResetFlags = new(App.FastFlags.Prop);
                    App.FastFlags.Prop.Clear();
                }
                else
                {
                    App.FastFlags.Prop = _preResetFlags!;
                    _preResetFlags = null;
                }

                RequestPageReloadEvent?.Invoke(this, EventArgs.Empty);
            }
        }
    }
}