const player = videojs('my-video');

// Your VAST XML Code
const vastAdXml = `<?xml version="1.0" encoding="UTF-8"?>
<VAST version="3.0">
    <Ad id="559470">
        <InLine>
            <AdSystem version="3.0">HilltopAds</AdSystem>
            <AdTitle>559470</AdTitle>
            <Creatives>
                <Creative>
                    <Linear skipoffset="00:00:15">
                        <Duration>00:00:19</Duration>
                        <MediaFiles>
                            <MediaFile delivery="progressive" type="video/mp4" bitrate="671" width="1920" height="1080">
                                <![CDATA[https://www.silent-basis.pro/152327/199276/559470_3406az.mp4]]>
                            </MediaFile>
                        </MediaFiles>
                    </Linear>
                </Creative>
            </Creatives>
        </InLine>
    </Ad>
</VAST>`;

// Convert the XML to a URL the player can read
const blob = new Blob([vastAdXml], { type: 'text/xml' });
const adUrl = URL.createObjectURL(blob);

// Initialize the Ads plugin
const options = {
    adTagUrl: adUrl
};

player.ima(options);

// Small fix for mobile autoplay/interaction
var contentPlayer = document.getElementById('my-video_html5_api');
if ((navigator.userAgent.match(/iPad/i) ||
      navigator.userAgent.match(/iPhone/i) ||
      navigator.userAgent.match(/Android/i))) {
  contentPlayer.addEventListener('touchend', function() {
      player.ima.initializeAdDisplayContainer();
  }, false);
}