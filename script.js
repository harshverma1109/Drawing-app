const canvas = document.getElementById('drawingCanvas');
        const ctx = canvas.getContext('2d');
        const colorPicker = document.getElementById('colorPicker');
        const brushSize = document.getElementById('brushSize');
        const sizeDisplay = document.getElementById('sizeDisplay');

        let isDrawing = false;
        let currentColor = '#000000';
        let currentSize = 5;
        let currentTool = 'brush';

        // Make canvas responsive
        function resizeCanvas() {
            const container = canvas.parentElement;
            const maxWidth = container.clientWidth;
            if (maxWidth < 860) {
                canvas.width = maxWidth;
                canvas.height = maxWidth * (600/860);
            }
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Initialize canvas
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        function startDrawing(e) {
            isDrawing = true;
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left || e.touches[0].clientX - rect.left;
            const y = e.clientY - rect.top || e.touches[0].clientY - rect.top;
            
            ctx.beginPath();
            ctx.moveTo(x, y);
        }

        function draw(e) {
            if (!isDrawing) return;
            
            e.preventDefault();
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left || e.touches[0].clientX - rect.left;
            const y = e.clientY - rect.top || e.touches[0].clientY - rect.top;

            ctx.lineWidth = currentSize;
            
            if (currentTool === 'eraser') {
                ctx.globalCompositeOperation = 'destination-out';
            } else {
                ctx.globalCompositeOperation = 'source-over';
                ctx.strokeStyle = currentColor;
            }

            ctx.lineTo(x, y);
            ctx.stroke();
        }

        function stopDrawing() {
            isDrawing = false;
            ctx.beginPath();
        }

        function selectColor(color, element) {
            currentColor = color;
            colorPicker.value = color;
            
            document.querySelectorAll('.preset-color').forEach(el => {
                el.classList.remove('active');
            });
            if (element) {
                element.classList.add('active');
            }

            if (currentTool === 'brush') {
                ctx.strokeStyle = currentColor;
            }
        }

        function selectTool(tool) {
            currentTool = tool;
            
            document.getElementById('brushBtn').classList.remove('active');
            document.getElementById('eraserBtn').classList.remove('active');
            
            if (tool === 'brush') {
                document.getElementById('brushBtn').classList.add('active');
                canvas.style.cursor = 'crosshair';
            } else {
                document.getElementById('eraserBtn').classList.add('active');
                canvas.style.cursor = 'cell';
            }
        }

        function clearCanvas() {
            if (confirm('Are you sure you want to clear the canvas?')) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }

        function saveDrawing() {
            const link = document.createElement('a');
            link.download = 'my-drawing.png';
            link.href = canvas.toDataURL();
            link.click();
        }

        // Event Listeners
        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseout', stopDrawing);

        // Touch support
        canvas.addEventListener('touchstart', startDrawing);
        canvas.addEventListener('touchmove', draw);
        canvas.addEventListener('touchend', stopDrawing);

        colorPicker.addEventListener('change', (e) => {
            selectColor(e.target.value);
        });

        brushSize.addEventListener('input', (e) => {
            currentSize = e.target.value;
            sizeDisplay.textContent = currentSize + 'px';
        });

        // Initialize
        selectTool('brush');
