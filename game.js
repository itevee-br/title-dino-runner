document.addEventListener("DOMContentLoaded", () => {
    let dinoY = 0;
    let jumpTimer = 0;
    let spikes = [];
    let gameOver = false;
    let score = 0;

    let groundChance = 10;
    let airChance = 10;

    const DINO_GROUND = "o";
    const DINO_JUMP = "º";
    const SPIKE_GROUND = ".";
    const SPIKE_AIR = "`´";
    const GROUND = "_";

    const imgElement = document.getElementById("msgImage");
    let currentImg = "msg0";

    function jump() {
        if (dinoY === 0) {
            dinoY = 1;
            jumpTimer = 6;
        }
    }

    document.addEventListener("click", jump);

    function update() {
        if (gameOver) return;

        if (dinoY === 1) {
            jumpTimer--;
            if (jumpTimer <= 0) dinoY = 0;
        }

        // Geração de obstáculos
        if (Math.random() < groundChance / 100) {
            spikes.push({pos:20, type:"ground"});
            groundChance = 5;
            airChance = 0;
        } else if (score >= 100 && Math.random() < airChance / 100) {
            spikes.push({pos:20, type:"air"});
            airChance = 5;
            groundChance = 0;
        }

        groundChance = Math.min(10, groundChance + 1);
        airChance = Math.min(10, airChance + 1);

        spikes = spikes.map(s => ({pos: s.pos - 1, type: s.type})).filter(s => s.pos >= 0);

        // Colisão
        spikes.forEach(s => {
            if (s.pos === 2) {
                if (s.type === "ground" && dinoY === 0) gameOver = true;
                if (s.type === "air" && dinoY === 1) gameOver = true;
            }
        });

        if (gameOver) {
            document.title = "-GAME OVER-";
            setTimeout(() => { document.title = "SCORE: " + score; }, 1000);
            return;
        }

        // Atualizar imagem apenas se mudar
        let newImg;
        if (score >= 666) newImg = "img/msg2.jpg";
        else if (score >= 111) newImg = "img/msg1.jpg";
        else newImg = "img/msg0.jpg";

        if (newImg !== currentImg) {
            imgElement.src = newImg;
            currentImg = newImg;
        }

        // Montar linha título
        let linha = "";
        for (let i = 0; i < 20; i++) {
            let spikeHere = spikes.find(s => s.pos === i);
            if (i === 2) linha += (dinoY === 0 ? DINO_GROUND : DINO_JUMP);
            else if (spikeHere) linha += (spikeHere.type === "ground" ? SPIKE_GROUND : SPIKE_AIR);
            else linha += GROUND;
        }

        score++;
        document.title = linha + "  " + score;
    }

    setInterval(update, 200);
});