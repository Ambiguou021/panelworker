<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Apaser Network • Proxy IPs</title>
    <link rel="icon" href="/favicon.ico" />
    <link rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=content_copy,search,filter_list,arrow_upward,arrow_downward&display=block" />
    <style>
        :root {
            --bg-primary: #0a0f1c;
            --bg-secondary: #131a2b;
            --bg-card: #1a2236;
            --bg-input: #0f1525;
            --border-color: #2a3450;
            --accent: #4f8cff;
            --accent-glow: rgba(79, 140, 255, 0.3);
            --text-primary: #eef3ff;
            --text-secondary: #a0b0d0;
            --text-muted: #60708c;
            --success: #2ecc71;
            --danger: #e74c3c;
            --warning: #f1c40f;
            --shadow: 0 8px 32px rgba(0,0,0,0.3);
            --radius: 16px;
            --radius-sm: 10px;
            --transition: 0.2s ease;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
            background: var(--bg-primary);
            background-image: radial-gradient(circle at 30% 0%, rgba(79, 140, 255, 0.08) 0%, transparent 50%),
                              radial-gradient(circle at 80% 100%, rgba(46, 204, 113, 0.05) 0%, transparent 50%);
            color: var(--text-primary);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 2rem 1.5rem;
            line-height: 1.6;
        }

        h1 {
            display: flex;
            align-items: center;
            gap: 0.8rem;
            font-size: 2.4rem;
            font-weight: 700;
            margin-bottom: 2rem;
            background: linear-gradient(135deg, #4f8cff, #7b68ee);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            flex-wrap: wrap;
            justify-content: center;
        }

        h1 img.icon {
            height: 2.2rem;
            filter: drop-shadow(0 0 8px var(--accent-glow));
            border-radius: 10px;
        }

        .controls {
            display: flex;
            gap: 1rem;
            margin-bottom: 1.5rem;
            width: 100%;
            max-width: 1200px;
            flex-wrap: wrap;
        }

        .search-box {
            flex: 1;
            min-width: 250px;
            position: relative;
        }

        .search-box input {
            width: 100%;
            padding: 0.8rem 1rem 0.8rem 2.8rem;
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            border-radius: 30px;
            color: var(--text-primary);
            font-size: 1rem;
            outline: none;
            transition: all var(--transition);
        }

        .search-box input:focus {
            border-color: var(--accent);
            box-shadow: 0 0 0 3px var(--accent-glow);
        }

        .search-box .search-icon {
            position: absolute;
            left: 1rem;
            top: 50%;
            transform: translateY(-50%);
            color: var(--text-muted);
        }

        .stats {
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            border-radius: 30px;
            padding: 0.8rem 1.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--text-secondary);
            font-size: 0.95rem;
        }

        .table-container {
            width: 100%;
            max-width: 1200px;
            height: 70vh;
            background: var(--bg-secondary);
            border-radius: var(--radius);
            border: 1px solid var(--border-color);
            overflow: hidden;
            box-shadow: var(--shadow);
            position: relative;
        }

        .table-scroll {
            height: 100%;
            overflow-y: auto;
            overflow-x: auto;
        }

        .proxy-table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
            min-width: 800px;
        }

        .proxy-table thead {
            position: sticky;
            top: 0;
            z-index: 10;
            background: var(--bg-input);
            backdrop-filter: blur(8px);
        }

        .proxy-table th {
            padding: 1rem 1.2rem;
            text-align: left;
            color: var(--text-secondary);
            font-weight: 600;
            font-size: 0.85rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            border-bottom: 2px solid var(--border-color);
            cursor: pointer;
            user-select: none;
            white-space: nowrap;
            transition: color var(--transition);
        }

        .proxy-table th:hover {
            color: var(--accent);
        }

        .proxy-table th .sort-icon {
            font-size: 1rem;
            vertical-align: middle;
            margin-left: 0.3rem;
        }

        .proxy-table td {
            padding: 0.85rem 1.2rem;
            color: var(--text-primary);
            border-bottom: 1px solid var(--border-color);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .proxy-ip {
            font-family: 'Fira Code', monospace;
            color: var(--accent);
            font-weight: 500;
        }

        .copy-btn {
            cursor: pointer;
            color: var(--text-muted);
            margin-right: 0.5rem;
            vertical-align: middle;
            transition: color var(--transition);
        }

        .copy-btn:hover {
            color: var(--accent);
        }

        .ping-good { color: var(--success); }
        .ping-medium { color: var(--warning); }
        .ping-bad { color: var(--danger); }

        .virtual-spacer {
            height: 1px;
        }

        .loading-row td {
            text-align: center;
            padding: 3rem;
            color: var(--text-muted);
            font-style: italic;
        }

        .error-row td {
            text-align: center;
            padding: 2rem;
            color: var(--danger);
        }

        @media (max-width: 768px) {
            h1 { font-size: 1.8rem; }
            .controls { flex-direction: column; }
            .search-box { min-width: 100%; }
            .table-container { height: 60vh; }
        }
    </style>
</head>

<body>
    <h1>
        <img class="icon" src="/favicon.ico" alt="Apaser Network Logo"> 
        Apaser Network
    </h1>

    <div class="controls">
        <div class="search-box">
            <span class="material-symbols-rounded search-icon">search</span>
            <input type="text" id="searchInput" placeholder="Search by IP, country, city or ISP...">
        </div>
        <div class="stats" id="statsDisplay">
            <span class="material-symbols-rounded">filter_list</span>
            <span id="recordCount">0</span> Proxies
        </div>
    </div>

    <div class="table-container" id="tableContainer">
        <div class="table-scroll" id="scrollContainer">
            <table class="proxy-table">
                <thead>
                    <tr>
                        <th style="width: 5%;">#</th>
                        <th style="width: 25%;" data-sort="ip">IP:Port <span class="sort-icon" id="sort-ip"></span></th>
                        <th style="width: 12%;" data-sort="ping">Ping <span class="sort-icon" id="sort-ping"></span></th>
                        <th style="width: 18%;" data-sort="country">Country <span class="sort-icon" id="sort-country"></span></th>
                        <th style="width: 15%;" data-sort="city">City <span class="sort-icon" id="sort-city"></span></th>
                        <th style="width: 25%;" data-sort="isp">ISP <span class="sort-icon" id="sort-isp"></span></th>
                    </tr>
                </thead>
                <tbody id="tableBody">
                    <tr class="loading-row"><td colspan="6">Loading proxy list...</td></tr>
                </tbody>
            </table>
            <div id="virtualSpacer" class="virtual-spacer"></div>
        </div>
    </div>

    <script type="module" defer>
        import { polyfillCountryFlagEmojis } from "https://cdn.skypack.dev/country-flag-emoji-polyfill";
        polyfillCountryFlagEmojis();
    </script>
    <script>
        // Dark mode
        if (localStorage.getItem('darkMode') === 'enabled') {
            document.body.classList.add('dark-mode');
        }

        // State
        let allProxies = [];
        let filteredProxies = [];
        let visibleStart = 0;
        let visibleCount = 25; // will be calculated dynamically
        const ROW_HEIGHT = 48; // approximate row height in px
        let currentSort = { field: null, asc: true };

        // DOM elements
        const tableBody = document.getElementById('tableBody');
        const scrollContainer = document.getElementById('scrollContainer');
        const virtualSpacer = document.getElementById('virtualSpacer');
        const searchInput = document.getElementById('searchInput');
        const recordCount = document.getElementById('recordCount');
        const sortHeaders = document.querySelectorAll('th[data-sort]');

        // Initialize
        loadGeoData();

        // Event Listeners
        searchInput.addEventListener('input', debounce(handleSearch, 300));
        scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', () => {
            calculateVisibleCount();
            renderVisibleRows();
        });

        sortHeaders.forEach(th => {
            th.addEventListener('click', () => {
                const field = th.dataset.sort;
                if (currentSort.field === field) {
                    currentSort.asc = !currentSort.asc;
                } else {
                    currentSort.field = field;
                    currentSort.asc = true;
                }
                updateSortIcons();
                sortAndFilter();
                renderVisibleRows();
            });
        });

        async function loadGeoData() {
            try {
                const res = await fetch("/proxy-ip/get");
                const { success, body, message } = await res.json();
                
                if (!success) {
                    throw new Error(`Fetch failed: ${message}`);
                }

                if (!body || !body.length) {
                    tableBody.innerHTML = '<tr class="error-row"><td colspan="6">No proxy IPs found</td></tr>';
                    return;
                }

                // Normalize data (expect ip, port, ping, country, city, isp, countryCode)
                allProxies = body.map((item, index) => ({
                    id: index + 1,
                    ip: item.ip || '-',
                    port: item.port || 443,
                    ping: item.ping ?? item.latency ?? null,
                    country: item.country || '-',
                    countryCode: item.countryCode || '',
                    city: item.city || '-',
                    isp: item.isp || '-'
                }));

                sortAndFilter(); // initial sort & filter
                calculateVisibleCount();
                renderVisibleRows();
                updateStats();

            } catch (err) {
                tableBody.innerHTML = `<tr class="error-row"><td colspan="6">Error: ${err.message}</td></tr>`;
                console.error(err);
            }
        }

        function handleSearch() {
            sortAndFilter();
            scrollContainer.scrollTop = 0;
            visibleStart = 0;
            renderVisibleRows();
        }

        function sortAndFilter() {
            const query = searchInput.value.toLowerCase().trim();
            
            // Filter
            if (!query) {
                filteredProxies = [...allProxies];
            } else {
                filteredProxies = allProxies.filter(p => 
                    p.ip.toLowerCase().includes(query) ||
                    p.country.toLowerCase().includes(query) ||
                    p.city.toLowerCase().includes(query) ||
                    p.isp.toLowerCase().includes(query)
                );
            }

            // Sort
            if (currentSort.field) {
                filteredProxies.sort((a, b) => {
                    let valA = a[currentSort.field];
                    let valB = b[currentSort.field];
                    
                    if (typeof valA === 'string') valA = valA.toLowerCase();
                    if (typeof valB === 'string') valB = valB.toLowerCase();
                    
                    if (valA == null) valA = '';
                    if (valB == null) valB = '';
                    
                    if (currentSort.field === 'ping') {
                        // null pings go to end
                        if (valA === '' || valA === null) return 1;
                        if (valB === '' || valB === null) return -1;
                        return currentSort.asc ? valA - valB : valB - valA;
                    }
                    
                    if (valA < valB) return currentSort.asc ? -1 : 1;
                    if (valA > valB) return currentSort.asc ? 1 : -1;
                    return 0;
                });
            }

            updateStats();
            updateVirtualHeight();
        }

        function updateStats() {
            recordCount.textContent = filteredProxies.length.toLocaleString();
        }

        function calculateVisibleCount() {
            const containerHeight = scrollContainer.clientHeight;
            visibleCount = Math.ceil(containerHeight / ROW_HEIGHT) + 5; // buffer
        }

        function handleScroll() {
            const scrollTop = scrollContainer.scrollTop;
            const newStart = Math.floor(scrollTop / ROW_HEIGHT);
            if (newStart !== visibleStart) {
                visibleStart = Math.max(0, Math.min(newStart, filteredProxies.length - visibleCount));
                renderVisibleRows();
            }
        }

        function updateVirtualHeight() {
            const totalHeight = filteredProxies.length * ROW_HEIGHT;
            virtualSpacer.style.height = totalHeight + 'px';
        }

        function renderVisibleRows() {
            if (!filteredProxies.length) {
                tableBody.innerHTML = '<tr class="loading-row"><td colspan="6">No matching proxies</td></tr>';
                virtualSpacer.style.height = '0px';
                return;
            }

            const end = Math.min(visibleStart + visibleCount, filteredProxies.length);
            const fragment = document.createDocumentFragment();
            
            for (let i = visibleStart; i < end; i++) {
                const proxy = filteredProxies[i];
                const row = document.createElement('tr');
                row.style.height = ROW_HEIGHT + 'px';
                
                const flag = proxy.countryCode 
                    ? String.fromCodePoint(...[...proxy.countryCode].map(c => 0x1F1E6 + c.charCodeAt(0) - 65)) 
                    : '';
                
                let pingClass = '';
                if (proxy.ping != null) {
                    if (proxy.ping < 100) pingClass = 'ping-good';
                    else if (proxy.ping < 250) pingClass = 'ping-medium';
                    else pingClass = 'ping-bad';
                }

                row.innerHTML = `
                    <td>${visibleStart + i - visibleStart + 1}</td>
                    <td>
                        <span class="material-symbols-rounded copy-btn" onclick="event.stopPropagation(); copyToClipboard('${proxy.ip}:${proxy.port}')">content_copy</span>
                        <span class="proxy-ip">${proxy.ip}:${proxy.port}</span>
                    </td>
                    <td class="${pingClass}">${proxy.ping != null ? proxy.ping + ' ms' : '-'}</td>
                    <td>${flag} ${proxy.country}</td>
                    <td>${proxy.city}</td>
                    <td>${proxy.isp}</td>
                `;
                fragment.appendChild(row);
            }

            tableBody.innerHTML = '';
            tableBody.appendChild(fragment);
            updateVirtualHeight();
        }

        function updateSortIcons() {
            document.querySelectorAll('.sort-icon').forEach(icon => {
                icon.textContent = '';
            });
            if (currentSort.field) {
                const icon = document.getElementById(`sort-${currentSort.field}`);
                if (icon) {
                    icon.textContent = currentSort.asc ? 'arrow_upward' : 'arrow_downward';
                }
            }
        }

        function copyToClipboard(text) {
            navigator.clipboard.writeText(text)
                .then(() => {
                    // subtle feedback
                    const toast = document.createElement('div');
                    toast.textContent = 'Copied!';
                    toast.style.cssText = `
                        position: fixed; bottom: 2rem; left: 50%; transform: translateX(-50%);
                        background: var(--accent); color: white; padding: 0.6rem 1.5rem;
                        border-radius: 30px; z-index: 9999; font-size: 0.95rem; opacity: 0;
                        transition: opacity 0.3s ease;
                    `;
                    document.body.appendChild(toast);
                    requestAnimationFrame(() => toast.style.opacity = '1');
                    setTimeout(() => {
                        toast.style.opacity = '0';
                        setTimeout(() => toast.remove(), 300);
                    }, 1500);
                })
                .catch(err => console.error('Copy failed:', err));
        }

        function debounce(fn, delay) {
            let timer;
            return function(...args) {
                clearTimeout(timer);
                timer = setTimeout(() => fn.apply(this, args), delay);
            };
        }
    </script>
</body>
</html>
