module.exports = {
    preLex: function (text, options) {
        return text.replace(
            /^(\s*)([a-zA-Z0-9_#-]*)((\.[a-zA-Z0-9_:\-\/\[\]]+)+)/gm,
            (match, spaces, tag, classes) => {
                if (!/[:\/\[\]]/.test(classes)) return match;
                const classList = classes.split(".").filter(Boolean).join(" ");
                return `${spaces}${tag || "div"}&attributes({'class': '${classList}'})`;
            }
        );
    }
};
