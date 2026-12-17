-- A stand-in for DaVinci Resolve, to run "Text style lab - fill titles" twice the way a creator does:
--   lua5.1 resolve-mock.lua "fill titles.lua" HOME
-- HOME holds Downloads/"Text style lab texts.txt". The timeline is 30 fps and starts at 01:00:00:00 (frame 108000).
-- Run 1 adds the markers. Then a pack title is dropped on each marker (on V2, 4 s long), and run 2 fills them.
-- Prints each marker, then each title's inputs as "set|item|tool|input|value".
-- Optional: "win" as a third argument runs it as on Windows (USERPROFILE, no HOME, \ in paths); "notime" as a
-- fourth makes bmd.readdir give names only, with no file times. A fifth argument: "noread" takes bmd.readfile away
-- (as in Resolve 21 free on Windows); "console" runs the first argument as a line pasted in the Console.
local HOME, WIN, NOTIME, MODE = arg[2], arg[3] == "win", arg[4] == "notime", arg[5]
local getenv = os.getenv
os.getenv = function(k)
  if WIN then if k == "USERPROFILE" then return HOME elseif k == "OS" then return "Windows_NT" elseif k == "HOME" then return nil end
  elseif k == "HOME" or k == "USERPROFILE" then return HOME end
  return getenv(k)
end
local function P(p) return WIN and (p:gsub("\\", "/")) or p end
local out = {}
local function val(v) if type(v) == "table" then return "{" .. tostring(v[1]) .. "," .. tostring(v[2]) .. "}" end return (tostring(v):gsub("\n", "\\n")) end
local tl = {start = 108000, markers = {}, tracks = {{}, {}}}
function tl:GetSetting(k) return "30" end
function tl:GetCurrentTimecode() return "01:00:02:00" end
function tl:DeleteMarkerByCustomData(d) for f, m in pairs(self.markers) do if m.customData == d then self.markers[f] = nil end end return true end
function tl:GetStartFrame() return self.start end
function tl:GetMarkers() return self.markers end
function tl:AddMarker(f, c, n, note, d, data) if self.markers[f] then return false end self.markers[f] = {name = n, color = c, note = note, duration = d, customData = data} return true end
function tl:GetTrackCount(t) return #self.tracks end
function tl:GetItemListInTrack(t, i) return self.tracks[i] end
function tl:InsertFusionTitleIntoTimeline() error("the fill script must not insert titles (it shifts the audio)") end
local function tool(item, name)
  local t = {Name = name}
  function t:SetInput(k, v) table.insert(out, "set|" .. item .. "|" .. name .. "|" .. k .. "|" .. val(v)) return true end
  return t
end
local function packTitle(n, at, len)
  local tools = {}
  for _, nm in ipairs({"Line1", "Line2", "Line3", "Turn"}) do tools[nm] = tool(n, nm) end
  local comp = {}
  function comp:FindTool(nm) return tools[nm] end
  function comp:Lock() end
  function comp:Unlock() end
  local it = {}
  function it:GetStart() return at end
  function it:GetDuration() return len end
  function it:GetFusionCompCount() return 1 end
  function it:GetFusionCompByIndex(i) return comp end
  return it
end
-- Something else on the timeline: the video, and a plain title that is not from the pack.
local clip = {GetStart = function() return 108000 end, GetDuration = function() return 900 end, GetFusionCompCount = function() return 0 end}
tl.tracks[1] = {clip}
local proj = {GetCurrentTimeline = function() return tl end}
-- As in Resolve 21: a script run from Workspace > Scripts gets the session as the global "resolve"; Resolve() is not there.
resolve = {GetProjectManager = function() return {GetCurrentProject = function() return proj end} end}
Resolve = nil
-- As in Resolve 21 on Windows: scripts run without the "package" and "io" libraries. Files are reached through
-- Resolve's bmd.readdir, bmd.fileexists and bmd.readfile (which reads a file holding one plain Lua table).
package = nil
local realio = io
io = nil
bmd = {}
function bmd.fileexists(p) local f = realio.open(P(p), "rb") if f then f:close() return true end return false end
function bmd.readfile(p)
  local f = realio.open(P(p), "rb") if not f then return nil end
  local src = f:read("*a") f:close()
  assert(not src:find("^%s*return") and not src:find("%-%-"), "bmd.readfile takes one plain table")
  local chunk = loadstring("return " .. src) setfenv(chunk, {}) return chunk()
end
function bmd.readdir(pattern)
  local dir, glob = P(pattern):match("^(.*)/([^/]*)$")
  local out = {}
  local pipe = realio.popen('cd "' .. dir .. '" && for f in ' .. glob:gsub(" ", "\\ "):gsub("%(", "\\("):gsub("%)", "\\)") .. '; do [ -e "$f" ] && echo "$(stat -c %Y "$f")|$f"; done')
  for line in pipe:lines() do local t, n = line:match("^(%d+)|(.*)$") if n then out[#out + 1] = {Name = n, WriteTime = (not NOTIME) and tonumber(t) or nil, IsDir = false} end end
  pipe:close()
  return out
end
if MODE == "noread" or MODE == "console" then bmd.readfile = nil end
local line
if MODE == "console" then local f = realio.open(arg[1], "rb") line = f:read("*a") f:close() assert(not line:find("\n"), "the Console line is one line") end
local function run() if line then assert(loadstring(line))() else dofile(arg[1]) end end
print("run|1")
run()
local fr = {}
for f, m in pairs(tl.markers) do table.insert(fr, f) print("marker|" .. f .. "|" .. m.color .. "|" .. m.name .. "|" .. m.duration .. "|" .. m.note) end
table.sort(fr)
for k, f in ipairs(fr) do table.insert(tl.tracks[2], packTitle(k, tl.start + f, 120)) end
print("run|2")
run()
for _, l in ipairs(out) do print(l) end
