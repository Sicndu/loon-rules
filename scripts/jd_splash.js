// 京东开屏补丁（配合可莉「京东去广告」使用）
// start：删除带 launchSource=splash / 广告计划 的开屏素材项
// xview2Config：删除带预下载视频的首页弹层（半透明「向上滑动」开屏）
// 只删条目，不拦接口，其余内容原样返回
const url = $request.url;
let body = $response.body;
const isStart = /functionId=start/.test(url), isX = /functionId=xview2Config/.test(url);
try {
  const obj = JSON.parse(body);
  let removed = 0;
  const isSplashItem = (e) => {
    if (!e || typeof e !== 'object' || Array.isArray(e)) return false;
    if (isStart) {
      const s = JSON.stringify(e);
      return /launchSource=splash/.test(s) || ('ynSkip' in e && /ad_plan_id/.test(s));
    }
    if (isX) {
      if (!('layerId' in e)) return false;
      const list = e.preDownLoadList;
      return Array.isArray(list) && list.some((x) => x && /\.(mp4|jpe?g|png|webp)/i.test(x.url || ''));
    }
    return false;
  };
  const walk = (n) => {
    if (Array.isArray(n)) {
      for (let i = n.length - 1; i >= 0; i--) {
        if (isSplashItem(n[i])) { n.splice(i, 1); removed++; } else walk(n[i]);
      }
    } else if (n && typeof n === 'object') {
      for (const k of Object.keys(n)) walk(n[k]);
    }
  };
  walk(obj);
  if (/functionId=start/.test(url)) {
    const d = obj.data || obj;
    if (Array.isArray(d.images)) d.images = [];
    if (d.showTimesDaily) d.showTimesDaily = 0;
  }
  if (removed > 0) console.log('京东开屏补丁: ' + url.match(/functionId=\w+/)[0] + ' 删除 ' + removed + ' 项');
  try { $persistentStore.write(JSON.stringify({ t: Date.now(), f: (url.match(/functionId=(\w+)/) || [])[1], removed }), 'jd_splash_last_' + ((url.match(/functionId=(\w+)/) || [])[1])); } catch (e) {}
  body = JSON.stringify(obj);
} catch (e) {}
$done({ body });
