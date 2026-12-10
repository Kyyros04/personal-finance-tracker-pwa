import {
    displayAppSpese, categories, codContainer, itemData, itemData_Tools,
    warning, modalCategState, modalTransitionState, objGraphView, GetCateg, titlePage, currentTab, date
} from './globalVar.js';

import {
    CloseCategGump, OpenCategGump, AddCateg, ModCateg,
    MergeCateg, RemCateg, LoadImg, images, colors, matColors, PickIcon, PickColor
} from './subComponent/componentCategory.js';

import {
    AddTransition, RemTransition, ModTransition,
    OpenAddTransitionGump, OpenModTransitionGump, OpenDelTransitionGump,
    CloseTransitionGump, GetTransitions
} from './subComponent/componentTransition.js';

import { ConfirmDate, objView, OpenToolsGump, CloseToolsGump } from './subComponent/componentTools.js';

import { componentSpese_Html } from './componentHtml.js';
import { computed, watch, nextTick } from 'vue';

let barChartInstance = null;
let donutChartInstance = null;

export default {
    data() {
        const OpenCategory = () => { currentTab.value = "categories"; };
        const OpenTransitions = () => { currentTab.value = "transitions"; };
        const OpenAnalyticsTools = () => {
            currentTab.value = "tools";
            if (!date.type) {
                itemData_Tools.type = "alltime";
                date.type = "alltime";
                date.value = "";
                itemData_Tools.tabBool = "block";
                itemData_Tools.sumBool = "block";
            }
            renderCharts();
        };

        const arrayTransitions = computed(() => GetTransitions(categories));

        const renderCharts = async () => {
            if (typeof window === 'undefined') return;
            await nextTick();

            const barCanvas = document.getElementById('barChart');
            const donutCanvas = document.getElementById('donutChart');
            if (!barCanvas || !donutCanvas) return;

            const mod = await import('chart.js/auto');
            const Chart = mod.Chart || mod.default;
            if (mod.registerables) Chart.register(...mod.registerables);

            // 1. Dati per la Ciambella (legge objView.value.h_bar)
            const hBarItems = Object.values(objView.value?.h_bar || {});
            const donutLabels = hBarItems.map(item => item.nCateg);
            const donutData = hBarItems.map(item => item.sum);
            const donutColors = hBarItems.map(item => item.color || '#10b981');

            if (donutChartInstance) donutChartInstance.destroy();
            donutChartInstance = new Chart(donutCanvas, {
                type: 'doughnut',
                data: {
                    labels: donutLabels,
                    datasets: [{
                        data: donutData,
                        backgroundColor: donutColors,
                        borderWidth: 2,
                        borderColor: '#111827'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '68%',
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: '#9ca3af', padding: 15 }
                        }
                    }
                }
            });

            // 2. Dati per le Barre Temporali (legge objView in base a date.type)
            let barLabels = [];
            let barValues = [];
            const view = objView.value || {};

            if (date.type === 'alltime' && view.all?.years) {
                barLabels = Object.keys(view.all.years);
                barValues = barLabels.map(y => view.all.years[y].sum);
            } else if (date.type === 'year' && view.year?.months) {
                const monthKeys = Object.keys(view.year.months);
                barLabels = monthKeys.map(m => objGraphView.trasmonth(m));
                barValues = monthKeys.map(m => view.year.months[m].sum);
            } else if (date.type === 'month' && view.month?.days) {
                barLabels = Object.keys(view.month.days).map(d => `Giorno ${d}`);
                barValues = Object.keys(view.month.days).map(d => view.month.days[d].sum);
            } else if ((date.type === 'week' || date.type === 'day') && view.week?.arr) {
                barLabels = view.week.arr.map(d => objGraphView.tras(d.index));
                barValues = view.week.arr.map(d => d.value.sum);
            }

            if (barChartInstance) barChartInstance.destroy();
            barChartInstance = new Chart(barCanvas, {
                type: 'bar',
                data: {
                    labels: barLabels,
                    datasets: [{
                        label: 'Spesa (€)',
                        data: barValues,
                        backgroundColor: '#10b981',
                        borderRadius: 6,
                        maxBarThickness: 42
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { color: '#9ca3af', callback: (v) => v + ' €' },
                            grid: { color: 'rgba(156, 163, 175, 0.1)' }
                        },
                        x: {
                            ticks: { color: '#9ca3af' },
                            grid: { display: false }
                        }
                    }
                }
            });
        };

        watch([objView, currentTab], () => {
            if (currentTab.value === 'tools' && itemData_Tools.tabBool === 'block') {
                renderCharts();
            }
        }, { deep: true });

        return {
            PickIcon, PickColor, images, colors, matColors, categories, codContainer, itemData,
            modalCategState, modalTransitionState, displayAppSpese, CloseCategGump, OpenCategGump,
            AddCateg, ModCateg, MergeCateg, AddTransition, RemTransition, ModTransition, warning,
            RemCateg, OpenAddTransitionGump, CloseTransitionGump, OpenModTransitionGump,
            OpenDelTransitionGump, currentTab, OpenCategory, OpenAnalyticsTools, OpenTransitions,
            arrayTransitions, objGraphView, objView, ConfirmDate, GetCateg, OpenToolsGump,
            CloseToolsGump, itemData_Tools, LoadImg
        };
    },
    template: componentSpese_Html
};
