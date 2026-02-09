// 获取按钮元素
const changeBtn = document.getElementById('changeBtn');
// 定义不同的欢迎语
const greetings = [
    "很高兴见到你！",
    "愿你每天都有好心情 ✨",
    "一起学习编程吧！",
    "这个网页是我自己做的～"
];

// 给按钮添加点击事件
changeBtn.addEventListener('click', function() {
    // 随机选一个欢迎语
    const randomGreet = greetings[Math.floor(Math.random() * greetings.length)];
    // 替换header里的p标签内容
    document.querySelector('header p').textContent = randomGreet;
});