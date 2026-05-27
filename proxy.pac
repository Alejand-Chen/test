function FindProxyForURL(url, host) {
    // 代理服务器地址，请替换为实际地址
    var proxyServer = "PROXY 192.168.0.2:8081";

    // 通配符匹配规则数组
    var proxyPatterns = [
        "*.github.com",
        "*.githubusercontent.com",
        "*.githubassets.com",
        "*.github.io",
        "github.com",
        "*.google.com.hk",
        "*.youtube.com",
        "*.googlevideo.com",
        "*.ytimg.com"
    ];

    // 循环匹配
    for (var i = 0; i < proxyPatterns.length; i++) {
        if (shExpMatch(host, proxyPatterns[i])) {
            return proxyServer;
        }
    }

    // 其他所有流量直连
    return "DIRECT";
}