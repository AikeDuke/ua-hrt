if (window.location.href.includes("mtf")) {
    document.getElementsByTagName("body")[0].classList.add("mtf");
} else if (window.location.href.includes("ftm")) {
    document.getElementsByTagName("body")[0].classList.add("ftm");
}

const sidebar = document.getElementById("sidebar");

var article_list = sidebar.getElementsByTagName("a");
for (i = 0; i < article_list.length; i++) {
    if (article_list[i].href === window.location.href) {
        article_list[i].classList.add("current");
        var parent = article_list[i].parentElement.parentElement;
        if (parent == null || parent.tagName == "BODY") {
            break;
        }
        while (parent.id !== "sidebar") {
            if (parent.className === "sidebar-category-content") {
                parent.previousElementSibling.click();
            }
            parent = parent.parentElement;
        }
    }
}

const container = document.getElementById("main");
var lastScroll = 0;
container.addEventListener("scroll", function () {
    const scrollBottom =
        container.scrollHeight - container.scrollTop - visualViewport.height;
    const scrollDelta = container.scrollTop - lastScroll;
    const shouldHide = scrollDelta > 4 && container.scrollTop > 96;
    const shouldShow = scrollDelta < -4 && scrollBottom > 96;
    console.log();
    if (shouldHide) {
        document.getElementById("menu-btn").style.top = "-64px";
    } else if (shouldShow) {
        document.getElementById("menu-btn").style.top = "0";
    }
    lastScroll = container.scrollTop;
});
