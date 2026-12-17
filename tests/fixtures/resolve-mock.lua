-- A stand-in for DaVinci Resolve: a timeline at 30 fps starting at 01:00:00:00 (frame 108000); titles default to 5 s.
-- Run: lua5.1 resolve-mock.lua "place texts.lua". Prints what the script did, then each placed title.
local log = {}
local tl = {start=108000, ph=108000, lock={}, markers={}, items={}, n=1}
function tl:GetTrackCount(t) return self.n end
function tl:GetIsTrackLocked(t,i) return self.lock[i] or false end
function tl:AddTrack(t) self.n=self.n+1; table.insert(log,"add track "..t); return true end
function tl:GetSetting(k) return "30" end
function tl:GetStartFrame() return self.start end
function tl:GetMarkers() return self.markers end
function tl:SetTrackLock(t,i,v) self.lock[i]=v; table.insert(log,"lock V"..i.."="..tostring(v)); return true end
function tl:AddMarker(f,c,n,note,d) self.markers[f]={name=n,color=c,duration=d}; table.insert(log,"marker "..f.." "..c.." "..n.." d"..d); return true end
function tl:SetCurrentTimecode(t) local h,m,s,f=t:match("(%d+):(%d+):(%d+):(%d+)"); self.ph=((h*60+m)*60+s)*30+f; table.insert(log,"playhead "..t); return true end
function tl:InsertFusionTitleIntoTimeline(n)

  local tr=nil; for i=1,self.n do if not self.lock[i] then tr=i break end end
  local it={s=self.ph,e=self.ph+150,name=n,tr=tr}
  function it:GetStart() return self.s end
  function it:SetEnd(e) self.e=e; return true end
  function it:GetDuration() return self.e-self.s end
  function it:GetTrackTypeAndIndex() return "video",self.tr end
  table.insert(log,"insert "..n.." at "..self.ph); table.insert(self.items,it); return it end
local proj={GetCurrentTimeline=function() return tl end}
-- As in Resolve 21: a script run from Workspace > Scripts gets the session as the global "resolve"; Resolve() is not there.
resolve={GetProjectManager=function() return {GetCurrentProject=function() return proj end} end, OpenPage=function() end}
Resolve=nil
dofile(arg[1])
for _,l in ipairs(log) do print(l) end
for _,it in ipairs(tl.items) do print("item|"..it.name.."|"..it.s.."|"..it.e.."|V"..tostring(it.tr)) end
