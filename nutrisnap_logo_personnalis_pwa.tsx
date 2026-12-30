// Bibliothèque de 12 recettes variées pour la ligne (épicerie de village à Mayotte)
// Logo minimaliste NutriSnap (carré arrondi vert émeraude, viseur photo, point et feuille stylisée)
const NUTRISNAP_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="16" fill="#10B981"/>
  <!-- Viseur d'appareil photo aux quatre coins -->
  <path d="M16 25V20C16 17.7909 17.7909 16 20 16H25" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M48 25V20C48 17.7909 46.2091 16 44 16H39" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M16 39V44C16 46.2091 17.7909 48 20 48H25" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M48 39V44C48 46.2091 46.2091 48 44 48H39" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Petit point capteur en haut à gauche -->
  <circle cx="22.5" cy="22.5" r="2.2" fill="white" fill-opacity="0.9"/>
  <!-- Feuille stylisée au centre -->
  <path d="M23 41C23 30 30 23 41 23C41 34 34 41 23 41Z" fill="white"/>
  <path d="M23 41L33 31" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;

const NUTRISNAP_LOGO_DATA_URI = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(NUTRISNAP_LOGO_SVG)}`;

// Composant Logo réutilisable dans l'interface
function NutriSnapLogo({ className = 'w-9 h-9' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={`${className} rounded-xl shadow-sm shrink-0`}
      aria-label="Logo NutriSnap"
    >
      <rect width="64" height="64" rx="16" fill="#10B981" />
      <path d="M16 25V20C16 17.7909 17.7909 16 20 16H25" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M48 25V20C48 17.7909 46.2091 16 44 16H39" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M16 39V44C16 46.2091 17.7909 48 20 48H25" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M48 39V44C48 46.2091 46.2091 48 44 48H39" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="22.5" cy="22.5" r="2.2" fill="white" fill-opacity="0.9" />
      <path d="M23 41C23 30 30 23 41 23C41 34 34 41 23 41Z" fill="white" />
      <path d="M23 41L33 31" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" />
    </svg>
  );
}

// Composant Carte Macronutriment
function MacroCard({ label, value, goal, colorClass, barClass }) {
  const safeGoal = Math.max(1, goal);
  const percentage = Math.min(100, Math.round((value / safeGoal) * 100));
  const isOver = value > goal;

  return (
    <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-100 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold text-slate-500">{label}</span>
        <span className={`text-[11px] font-bold ${isOver ? 'text-rose-500' : colorClass}`}>
          {percentage}%
        </span>
      </div>
      <div className="flex items-baseline gap-1 mb-2.5">
        <span className="text-lg font-extrabold text-slate-900">{Math.round(value)}g</span>
        <span className="text-xs text-slate-400">/ {Math.round(goal)}g</span>
      </div>
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${isOver ? 'bg-rose-500' : barClass}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function App() {
  // Onglets : 'journal', 'recipes', 'scanner', 'goals'
  // Injection dynamique du favicon, apple-touch-icon et du manifeste PWA
  useEffect(() => {
    // 1. Favicon standard
    let favicon = document.querySelector("link[rel='icon']");
    if (!favicon) {
      favicon = document.createElement('link');
      favicon.rel = 'icon';
      document.head.appendChild(favicon);
    }
    favicon.type = 'image/svg+xml';
    favicon.href = NUTRISNAP_LOGO_DATA_URI;

    // 2. Icône d'écran d'accueil iOS / Android
    let appleIcon = document.querySelector("link[rel='apple-touch-icon']");
    if (!appleIcon) {
      appleIcon = document.createElement('link');
      appleIcon.rel = 'apple-touch-icon';
      document.head.appendChild(appleIcon);
    }
    appleIcon.href = NUTRISNAP_LOGO_DATA_URI;

    // 3. Manifeste PWA dynamique (sans fichier externe requis)
    const manifest = {
      name: 'NutriSnap',
      short_name: 'NutriSnap',
      description: 'Suivi nutritionnel et recettes équilibrées par photo, 100 % gratuit.',
      start_url: '.',
      display: 'standalone',
      background_color: '#0f172a',
      theme_color: '#10B981',
      icons: [
        {
          src: NUTRISNAP_LOGO_DATA_URI,
          sizes: '192x192 512x512',
          type: 'image/svg+xml',
          purpose: 'any maskable'
        }
      ]
    };

    const manifestBlob = new Blob([JSON.stringify(manifest)], { type: 'application/json' });
    const manifestUrl = URL.createObjectURL(manifestBlob);

    let manifestLink = document.querySelector("link[rel='manifest']");
    if (!manifestLink) {
      manifestLink = document.createElement('link');
      manifestLink.rel = 'manifest';
      document.head.appendChild(manifestLink);
    }
    manifestLink.href = manifestUrl;

    return () => {
      URL.revokeObjectURL(manifestUrl);
    };
  }, []);

  const [selectedDate, setSelectedDate] = useState(() => formatDateKey(new Date()));

  // Profil morphologique persistant (mixte par défaut)
  const [morphoProfileId, setMorphoProfileId] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
      return saved && MORPHO_PROFILES.some((p) => p.id === saved) ? saved : 'mixte';
    } catch {
      return 'mixte';
    }
  });

  const activeProfile = useMemo(
    () => MORPHO_PROFILES.find((p) => p.id === morphoProfileId) || MORPHO_PROFILES[1],
    [morphoProfileId]
  );

  // État des objectifs (persistant)
  const [goals, setGoals] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GOALS);
      return saved ? { ...DEFAULT_GOALS, ...JSON.parse(saved) } : DEFAULT_GOALS;
    } catch {
      return DEFAULT_GOALS;
    }
  });

  // État des repas (persistant)
  const [meals, setMeals] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.MEALS);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  // Notification toast simple (sans alert/confirm)
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3000);
  };

  // Sauvegarde automatique dans localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, morphoProfileId);
    } catch {
      // ignore
    }
  }, [morphoProfileId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
    } catch {
      showToast("Impossible de sauvegarder les objectifs localement.", "error");
    }
  }, [goals]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.MEALS, JSON.stringify(meals));
    } catch {
      showToast("Espace de stockage local plein. Essayez de supprimer d'anciennes photos.", "error");
    }
  }, [meals]);

  // États pour l'onglet Recettes
  const [recipeSearch, setRecipeSearch] = useState('');
  const [recipeFilterCat, setRecipeFilterCat] = useState('all');
  const [pantryOnlyFilter, setPantryOnlyFilter] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [portionMultiplier, setPortionMultiplier] = useState(1);

  const filteredRecipes = useMemo(() => {
    const query = recipeSearch.trim().toLowerCase();
    return RECIPES_LIBRARY.filter((r) => {
      const matchCat = recipeFilterCat === 'all' || r.category === recipeFilterCat;
      const matchPantry = !pantryOnlyFilter || r.pantryOnly;
      const matchQuery =
        !query ||
        r.name.toLowerCase().includes(query) ||
        r.tags.some((t) => t.toLowerCase().includes(query)) ||
        r.ingredients.some((i) => i.name.toLowerCase().includes(query));
      return matchCat && matchPantry && matchQuery;
    });
  }, [recipeSearch, recipeFilterCat, pantryOnlyFilter]);
    setSelectedRecipe(recipe);
    setPortionMultiplier(1);
  };

  const handleAddRecipeToJournal = () => {
    if (!selectedRecipe) return;
    const scaledCalories = Math.round(selectedRecipe.calories * portionMultiplier);
    const scaledProtein = Math.round(selectedRecipe.protein * portionMultiplier);
    const scaledCarbs = Math.round(selectedRecipe.carbs * portionMultiplier);
    const scaledFat = Math.round(selectedRecipe.fat * portionMultiplier);

    const newMeal = {
      id: `meal_${Date.now()}`,
      date: selectedDate,
      createdAt: Date.now(),
      name: selectedRecipe.name,
      category: selectedRecipe.category,
      calories: scaledCalories,
      protein: scaledProtein,
      carbs: scaledCarbs,
      fat: scaledFat,
      serving: `${String(portionMultiplier).replace('.', ',')}x portion`,
      ingredients: selectedRecipe.ingredients.map((i) => ({
        name: i.name,
        amount: `${formatScaledAmount(i.amount, portionMultiplier)} ${i.unit}`,
        calories: 0
      })),
      image: null
    };
    setMeals((prev) => [newMeal, ...prev]);
    setSelectedRecipe(null);
    setActiveTab('journal');
    showToast(`Recette ajoutée (${scaledCalories} kcal) !`);
  };

  // États pour le Scanner IA
  const fileInputRef = useRef(null);
  const [scanImage, setScanImage] = useState(null);
  const [scanNote, setScanNote] = useState('');
  const [scanCategory, setScanCategory] = useState('dejeuner');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [scanError, setScanError] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  // États pour la modale d'ajout / édition manuelle
  const [mealModalOpen, setMealModalOpen] = useState(false);
  const [editingMeal, setEditingMeal] = useState(null);
  const [formMeal, setFormMeal] = useState({
    name: '',
    category: 'dejeuner',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    serving: '1 portion'
  });

  // État formulaire objectifs
  const [goalDraft, setGoalDraft] = useState(goals);
  useEffect(() => {
    setGoalDraft(goals);
  }, [goals, activeTab]);

  // Repas et totaux de la journée sélectionnée
  const dailyMeals = useMemo(() => {
    return meals
      .filter((m) => m.date === selectedDate)
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }, [meals, selectedDate]);

  const dailyTotals = useMemo(() => {
    return dailyMeals.reduce(
      (acc, meal) => ({
        calories: acc.calories + (Number(meal.calories) || 0),
        protein: acc.protein + (Number(meal.protein) || 0),
        carbs: acc.carbs + (Number(meal.carbs) || 0),
        fat: acc.fat + (Number(meal.fat) || 0)
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [dailyMeals]);

  // Gestion du chargement d'image pour le scan
  const handleImageFile = async (file) => {
    if (!file || !file.type.startsWith('image/')) {
      setScanError('Veuillez sélectionner une image valide (JPG, PNG, WebP).');
      return;
    }
    setScanError('');
    setScanResult(null);
    try {
      const compressed = await compressImageToDataUrl(file);
      setScanImage(compressed);
    } catch {
      setScanError("Erreur lors de la lecture de l'image.");
    }
  };

  const handleAnalyzePhoto = async () => {
    if (!scanImage) return;
    setIsAnalyzing(true);
    setScanError('');
    try {
      const result = await analyzeMealWithGemini(scanImage, scanNote);
      setScanResult({
        ...result,
        category: scanCategory,
        image: scanImage
      });
    } catch {
      setScanError("L'analyse IA a échoué. Vérifiez votre connexion ou réessayez.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveScannedMeal = () => {
    if (!scanResult) return;
    const newMeal = {
      id: `meal_${Date.now()}`,
      date: selectedDate,
      createdAt: Date.now(),
      name: scanResult.name.trim() || 'Repas scanné',
      category: scanResult.category || 'dejeuner',
      calories: Math.max(0, Math.round(Number(scanResult.calories) || 0)),
      protein: Math.max(0, Math.round(Number(scanResult.protein) || 0)),
      carbs: Math.max(0, Math.round(Number(scanResult.carbs) || 0)),
      fat: Math.max(0, Math.round(Number(scanResult.fat) || 0)),
      serving: scanResult.serving || '1 portion',
      ingredients: scanResult.ingredients || [],
      notes: scanResult.notes || '',
      image: scanResult.image || null
    };
    setMeals((prev) => [newMeal, ...prev]);
    setScanImage(null);
    setScanNote('');
    setScanResult(null);
    setActiveTab('journal');
    showToast('Repas ajouté au journal !');
  };

  // Ouverture modale ajout manuel
  const openAddManualModal = () => {
    setEditingMeal(null);
    setFormMeal({
      name: '',
      category: 'dejeuner',
      calories: '',
      protein: '',
      carbs: '',
      fat: '',
      serving: '1 portion'
    });
    setMealModalOpen(true);
  };

  // Ouverture modale édition d'un repas existant
  const openEditMealModal = (meal) => {
    setEditingMeal(meal);
    setFormMeal({
      name: meal.name || '',
      category: meal.category || 'dejeuner',
      calories: String(meal.calories ?? ''),
      protein: String(meal.protein ?? ''),
      carbs: String(meal.carbs ?? ''),
      fat: String(meal.fat ?? ''),
      serving: meal.serving || '1 portion'
    });
    setMealModalOpen(true);
  };

  const handleSaveManualMeal = (e) => {
    e.preventDefault();
    if (!formMeal.name.trim()) {
      showToast('Veuillez indiquer un nom de repas.', 'error');
      return;
    }

    const payload = {
      name: formMeal.name.trim(),
      category: formMeal.category,
      calories: Math.max(0, Math.round(Number(formMeal.calories) || 0)),
      protein: Math.max(0, Math.round(Number(formMeal.protein) || 0)),
      carbs: Math.max(0, Math.round(Number(formMeal.carbs) || 0)),
      fat: Math.max(0, Math.round(Number(formMeal.fat) || 0)),
      serving: formMeal.serving.trim() || '1 portion'
    };

    if (editingMeal) {
      setMeals((prev) =>
        prev.map((m) => (m.id === editingMeal.id ? { ...m, ...payload } : m))
      );
      showToast('Repas mis à jour.');
    } else {
      const newMeal = {
        id: `meal_${Date.now()}`,
        date: selectedDate,
        createdAt: Date.now(),
        ...payload,
        ingredients: [],
        image: null
      };
      setMeals((prev) => [newMeal, ...prev]);
      showToast('Repas ajouté manuellement.');
    }
    setMealModalOpen(false);
  };

  const handleDeleteMeal = (id) => {
    setMeals((prev) => prev.filter((m) => m.id !== id));
    showToast('Repas supprimé.');
  };

  // Sélection d'un profil morphologique
  const handleSelectMorphoProfile = (profile) => {
    setMorphoProfileId(profile.id);
    setGoalDraft({
      calories: profile.calories,
      protein: profile.protein,
      carbs: profile.carbs,
      fat: profile.fat
    });
    setGoals({
      calories: profile.calories,
      protein: profile.protein,
      carbs: profile.carbs,
      fat: profile.fat
    });
    showToast(`Profil ${profile.label} appliqué !`);
  };

  // Sauvegarde manuelle des objectifs
  const handleSaveGoals = (e) => {
    e.preventDefault();
    const updated = {
      calories: Math.max(500, Math.round(Number(goalDraft.calories) || DEFAULT_GOALS.calories)),
      protein: Math.max(0, Math.round(Number(goalDraft.protein) || 0)),
      carbs: Math.max(0, Math.round(Number(goalDraft.carbs) || 0)),
      fat: Math.max(0, Math.round(Number(goalDraft.fat) || 0))
    };
    setGoals(updated);
    showToast('Objectifs enregistrés !');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-28">
      {/* En-tête épuré */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <NutriSnapLogo className="w-9 h-9" />
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                NutriSnap
              </h1>
              <p className="text-[11px] font-medium text-emerald-600 mt-0.5">
                {activeProfile.label} • 100% Gratuit
              </p>
            </div>
          </div>

          {

          {activeTab === 'journal' && (
            <button
              onClick={openAddManualModal}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition text-xs font-bold"
            >
              <Plus className="w-4 h-4" />
              <span>Ajout manuel</span>
            </button>
          )}
          {activeTab === 'recipes' && (
            <button
              onClick={() => setActiveTab('goals')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition text-xs font-bold"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{activeProfile.label}</span>
            </button>
          )}
        </div>
      </header>

      {
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl shadow-lg text-sm font-semibold flex items-center gap-2 transition-all bg-slate-900 text-white">
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-rose-400" />
          ) : (
            <Check className="w-4 h-4 text-emerald-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Contenu principal */}
      <main className="max-w-xl mx-auto px-4 pt-5 space-y-5">
        {/* ================= ONGLET JOURNAL ================= */}
        {activeTab === 'journal' && (
          <>
            {/* Navigation par date */}
            <div className="flex items-center justify-between bg-white rounded-2xl p-2 shadow-sm border border-slate-100">
              <button
                onClick={() => setSelectedDate((prev) => shiftDateKey(prev, -1))}
                className="p-2.5 rounded-xl hover:bg-slate-100 text-slate-600 transition"
                aria-label="Jour précédent"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() => setSelectedDate(formatDateKey(new Date()))}
                className="text-center px-3 py-1 rounded-xl hover:bg-slate-50 transition"
                title="Revenir à aujourd'hui"
              >
                <span className="block text-sm font-bold text-slate-900 capitalize">
                  {formatDisplayDate(selectedDate)}
                </span>
                <span className="block text-[11px] text-slate-400">{selectedDate}</span>
              </button>

              <button
                onClick={() => setSelectedDate((prev) => shiftDateKey(prev, 1))}
                className="p-2.5 rounded-xl hover:bg-slate-100 text-slate-600 transition"
                aria-label="Jour suivant"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Tableau de bord calorique */}
            <section className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-emerald-500" />
                  <h2 className="text-sm font-bold text-slate-800">Bilan calorique</h2>
                </div>
                <button
                  onClick={() => setActiveTab('goals')}
                  className="text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  Profil & Objectifs
                </button>
              </div>

              <CalorieRing consumed={dailyTotals.calories} goal={goals.calories} />

              <div className="grid grid-cols-3 gap-3 mt-5">
                <MacroCard
                  label="Protéines"
                  value={dailyTotals.protein}
                  goal={goals.protein}
                  colorClass="text-emerald-600"
                  barClass="bg-emerald-500"
                />
                <MacroCard
                  label="Glucides"
                  value={dailyTotals.carbs}
                  goal={goals.carbs}
                  colorClass="text-amber-600"
                  barClass="bg-amber-400"
                />
                <MacroCard
                  label="Lipides"
                  value={dailyTotals.fat}
                  goal={goals.fat}
                  colorClass="text-sky-600"
                  barClass="bg-sky-500"
                />
              </div>
            </section>

            {/* Liste des repas de la journée */}
            <section className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-base font-extrabold text-slate-900">
                  Repas du jour ({dailyMeals.length})
                </h2>
                <button
                  onClick={() => setActiveTab('recipes')}
                  className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1"
                >
                  <ChefHat className="w-3.5 h-3.5" /> Idées recettes
                </button>
              </div>

              {dailyMeals.length === 0 ? (
                <div className="bg-white rounded-3xl p-8 text-center border border-dashed border-slate-200">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    <Utensils className="w-7 h-7" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-800">Aucun repas enregistré</h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                    Choisissez une recette dosée pour votre profil, scannez votre assiette ou ajoutez un repas manuellement.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
                    <button
                      onClick={() => setActiveTab('recipes')}
                      className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition flex items-center gap-1.5"
                    >
                      <ChefHat className="w-4 h-4" />
                      Voir les recettes
                    </button>
                    <button
                      onClick={() => setActiveTab('scanner')}
                      className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition flex items-center gap-1.5"
                    >
                      <Camera className="w-4 h-4 text-emerald-400" />
                      Scanner
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {dailyMeals.map((meal) => {
                    const catInfo =
                      MEAL_CATEGORIES.find((c) => c.id === meal.category) || MEAL_CATEGORIES[1];
                    const CatIcon = catInfo.icon;

                    return (
                      <article
                        key={meal.id}
                        className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-100 flex items-center gap-3.5"
                      >
                        {meal.image ? (
                          <img
                            src={meal.image}
                            alt={meal.name}
                            className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-100"
                          />
                        ) : (
                          <div className={`w-16 h-16 rounded-xl flex items-center justify-center shrink-0 ${catInfo.color}`}>
                            <CatIcon className="w-6 h-6" />
                          </div>
                        )}

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                                {catInfo.fullLabel} {meal.serving ? `• ${meal.serving}` : ''}
                              </span>
                              <h3 className="text-sm font-bold text-slate-900 truncate">
                                {meal.name}
                              </h3>
                            </div>
                            <span className="text-sm font-extrabold text-emerald-600 shrink-0">
                              {meal.calories} kcal
                            </span>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                              <span className="px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700">
                                P: {meal.protein}g
                              </span>
                              <span className="px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-700">
                                G: {meal.carbs}g
                              </span>
                              <span className="px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-700">
                                L: {meal.fat}g
                              </span>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => openEditMealModal(meal)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                                aria-label="Modifier"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteMeal(meal.id)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                                aria-label="Supprimer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}

        {/* ================= ONGLET RECETTES & LIGNE ================= */}
        {activeTab === 'recipes' && (
          <section className="space-y-4">
            {/* Bandeau Profil Morphologique actif */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-4 shadow-sm flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-wide">
                    Profil actif : {activeProfile.label}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  {activeProfile.description}
                </p>
                <div className="flex items-center gap-3 mt-2.5 text-[11px] font-bold text-slate-200">
                  <span>{goals.calories} kcal/j</span>
                  <span className="text-emerald-400">P: {goals.protein}g</span>
                  <span className="text-amber-300">G: {goals.carbs}g</span>
                  <span className="text-sky-300">L: {goals.fat}g</span>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('goals')}
                className="shrink-0 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition"
              >
                Changer
              </button>
            </div>

            {/* Recherche */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={recipeSearch}
                onChange={(e) => setRecipeSearch(e.target.value)}
                placeholder="Rechercher : thon, riz, lentilles, œufs, sardine..."
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 shadow-xs"
              />
            </div>

            {/* Filtre rapide Placard / Épicerie uniquement */}
            <div className="flex items-center justify-between gap-2 bg-amber-50/80 border border-amber-200/70 rounded-2xl px-3.5 py-2.5">
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-amber-900">
                  Placard / Épicerie uniquement
                </p>
                <p className="text-[10px] text-amber-800/80">
                  Recettes faisables sans produits frais (conserves & secs)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPantryOnlyFilter((prev) => !prev)}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                  pantryOnlyFilter
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-white text-amber-800 border border-amber-300 hover:bg-amber-100'
                }`}
              >
                {pantryOnlyFilter ? 'Activé' : 'Activer'}
              </button>
            </div>

            {/* Filtres par moment de la journée */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {[
                { id: 'all', label: 'Tout' },
                ...MEAL_CATEGORIES.map((c) => ({ id: c.id, label: c.label }))
              ].map((tab) => {
                const active = recipeFilterCat === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setRecipeFilterCat(tab.id)}
                    className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                      active
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Liste des cartes recettes */}
            <div className="space-y-3">
              {filteredRecipes.length === 0 ? (
                <div className="bg-white rounded-2xl p-6 text-center text-sm text-slate-500 border border-slate-100">
                  Aucune recette trouvée pour cette recherche.
                </div>
              ) : (
                filteredRecipes.map((recipe) => {
                  const catInfo =
                    MEAL_CATEGORIES.find((c) => c.id === recipe.category) || MEAL_CATEGORIES[1];
                  const CatIcon = catInfo.icon;

                  return (
                    <article
                      key={recipe.id}
                      onClick={() => openRecipeDetail(recipe)}
                      className="cursor-pointer bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:border-emerald-300 transition space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${catInfo.color}`}>
                            <CatIcon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                              {recipe.name}
                            </h3>
                            <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500 font-medium">
                              <span>{catInfo.fullLabel}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {recipe.prepTime}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="block text-sm font-extrabold text-emerald-600">
                            {recipe.calories} kcal
                          </span>
                          <span className="block text-[10px] font-semibold text-slate-400">
                            1 portion
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                          <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700">
                            P {recipe.protein}g
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700">
                            G {recipe.carbs}g
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-sky-50 text-sky-700">
                            L {recipe.fat}g
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1">
                          Grammages & astuces <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </section>
        )}

        {/* ================= ONGLET SCANNER IA ================= */}
        {activeTab === 'scanner' && (
          <section className="space-y-5">
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 space-y-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">Scanner un repas par photo</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Importez ou photographiez votre plat : l'IA estime les calories et macros. Ajoutez vos ingrédients ci-dessous pour une estimation encore plus juste.
                </p>
              </div>

              {/* Zone d'upload / drag & drop */}
              {!scanImage ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) handleImageFile(file);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition ${
                    isDragging
                      ? 'border-emerald-500 bg-emerald-50/60'
                      : 'border-slate-200 hover:border-emerald-400 hover:bg-slate-50'
                  }`}
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    <Camera className="w-8 h-8" />
                  </div>
                  <p className="text-sm font-bold text-slate-800">
                    Cliquez pour prendre ou importer une photo
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Ou glissez-déposez une image JPG, PNG ou WebP
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleImageFile(file);
                    }}
                  />
                </div>
              ) : (
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                  <img
                    src={scanImage}
                    alt="Aperçu du repas"
                    className="w-full max-h-72 object-cover"
                  />
                  <button
                    onClick={() => {
                      setScanImage(null);
                      setScanResult(null);
                      setScanError('');
                    }}
                    className="absolute top-3 right-3 p-2 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 transition"
                    aria-label="Retirer la photo"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Sélecteur de catégorie + description additionnelle */}
              {!scanResult && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Catégorie du repas
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {MEAL_CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        const active = scanCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setScanCategory(cat.id)}
                            className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold border transition ${
                              active
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            <span className="truncate">{cat.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Ingrédients / précisions optionnelles (recommandé)
                    </label>
                    <input
                      type="text"
                      value={scanNote}
                      onChange={(e) => setScanNote(e.target.value)}
                      placeholder="Ex : 1 c. à s. d'huile d'olive, sauce fromage, 150 g poulet..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                    />
                  </div>

                  {scanError && (
                    <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{scanError}</span>
                    </div>
                  )}

                  <button
                    onClick={handleAnalyzePhoto}
                    disabled={!scanImage || isAnalyzing}
                    className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-sm transition flex items-center justify-center gap-2 shadow-sm"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Analyse nutritionnelle en cours...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        <span>Analyser avec l'IA</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Écran de résultat modifiable avant ajout */}
            {scanResult && (
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-emerald-200 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                    Estimation modifiable
                  </span>
                  <button
                    onClick={() => setScanResult(null)}
                    className="text-xs font-semibold text-slate-400 hover:text-slate-700 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Re-analyser
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Nom du plat</label>
                    <input
                      type="text"
                      value={scanResult.name}
                      onChange={(e) => setScanResult({ ...scanResult, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Calories (kcal)</label>
                      <input
                        type="number"
                        min="0"
                        value={scanResult.calories}
                        onChange={(e) =>
                          setScanResult({ ...scanResult, calories: Number(e.target.value) })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-extrabold text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Portion</label>
                      <input
                        type="text"
                        value={scanResult.serving}
                        onChange={(e) => setScanResult({ ...scanResult, serving: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-bold text-emerald-700 mb-1">Protéines (g)</label>
                      <input
                        type="number"
                        min="0"
                        value={scanResult.protein}
                        onChange={(e) =>
                          setScanResult({ ...scanResult, protein: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-amber-700 mb-1">Glucides (g)</label>
                      <input
                        type="number"
                        min="0"
                        value={scanResult.carbs}
                        onChange={(e) =>
                          setScanResult({ ...scanResult, carbs: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-sky-700 mb-1">Lipides (g)</label>
                      <input
                        type="number"
                        min="0"
                        value={scanResult.fat}
                        onChange={(e) =>
                          setScanResult({ ...scanResult, fat: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-sky-500/30"
                      />
                    </div>
                  </div>
                </div>

                {/* Ingrédients détectés */}
                {scanResult.ingredients?.length > 0 && (
                  <div className="bg-slate-50 rounded-2xl p-3.5 space-y-2">
                    <h3 className="text-xs font-bold text-slate-700">Ingrédients détectés</h3>
                    <ul className="divide-y divide-slate-200/70">
                      {scanResult.ingredients.map((ing, idx) => (
                        <li key={idx} className="py-1.5 flex items-center justify-between text-xs">
                          <span className="text-slate-700 font-medium">
                            {ing.name} <span className="text-slate-400">({ing.amount})</span>
                          </span>
                          <span className="font-bold text-slate-800">{Math.round(ing.calories)} kcal</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {scanResult.notes && (
                  <p className="text-xs flex items-start gap-1.5 bg-amber-50/70 text-amber-800 p-3 rounded-xl">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{scanResult.notes}</span>
                  </p>
                )}

                <button
                  onClick={handleSaveScannedMeal}
                  className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition flex items-center justify-center gap-2 shadow-sm"
                >
                  <Check className="w-5 h-5 text-emerald-400" />
                  <span>Valider et ajouter au journal</span>
                </button>
              </div>
            )}
          </section>
        )}

        {/* ================= ONGLET OBJECTIFS & PROFIL ================= */}
        {activeTab === 'goals' && (
          <section className="space-y-5">
            {/* Sélecteur de profil morphologique */}
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 space-y-3.5">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">Mon profil morphologique</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Pas sûr entre mésomorphe et endomorphe ? Choisis <strong>Mixte Méso-Endo</strong> pour un équilibre optimal.
                </p>
              </div>

              <div className="space-y-2.5">
                {MORPHO_PROFILES.map((profile) => {
                  const selected = morphoProfileId === profile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => handleSelectMorphoProfile(profile)}
                      className={`w-full text-left p-3.5 rounded-2xl border-2 transition ${
                        selected
                          ? 'border-emerald-500 bg-emerald-50/40'
                          : 'border-slate-100 bg-slate-50/50 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-slate-900">
                            {profile.label}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              selected
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {profile.badge}
                          </span>
                        </div>
                        {selected && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                      </div>
                      <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                        {profile.subtitle}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                        {profile.description}
                      </p>
                      <div className="flex items-center gap-3 mt-2 text-[11px] font-bold text-slate-700">
                        <span>{profile.calories} kcal</span>
                        <span className="text-emerald-700">P: {profile.protein}g</span>
                        <span className="text-amber-700">G: {profile.carbs}g</span>
                        <span className="text-sky-700">L: {profile.fat}g</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Réglage personnalisé */}
            <form
              onSubmit={handleSaveGoals}
              className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 space-y-4"
            >
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Ajustement personnalisé</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Modifie librement tes calories ou macros si besoin.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Objectif calorique quotidien (kcal)
                  </label>
                  <input
                    type="number"
                    min="500"
                    max="10000"
                    value={goalDraft.calories}
                    onChange={(e) => setGoalDraft({ ...goalDraft, calories: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-emerald-700 mb-1.5">
                      Protéines (g)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={goalDraft.protein}
                      onChange={(e) => setGoalDraft({ ...goalDraft, protein: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-amber-700 mb-1.5">
                      Glucides (g)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={goalDraft.carbs}
                      onChange={(e) => setGoalDraft({ ...goalDraft, carbs: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-sky-700 mb-1.5">
                      Lipides (g)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={goalDraft.fat}
                      onChange={(e) => setGoalDraft({ ...goalDraft, fat: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-sky-500/30"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5 text-emerald-400" />
                <span>Enregistrer mes objectifs</span>
              </button>
            </form>

            <div className="bg-emerald-50/70 rounded-2xl p-4 border border-emerald-100 text-xs text-emerald-900 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Les estimations nutritionnelles restent indicatives. Tes repas, ton profil et tes objectifs sont enregistrés localement sur ton appareil, sans abonnement.
              </p>
            </div>
          </section>
        )}
      </main>

      {/* ================= MODALE DÉTAIL RECETTE ================= */}
      {selectedRecipe && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full sm:max-w-lg max-h-[90vh] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden">
            {/* En-tête modale */}
            <div className="p-5 pb-3 border-b border-slate-100 flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                  {(MEAL_CATEGORIES.find((c) => c.id === selectedRecipe.category) || MEAL_CATEGORIES[1]).fullLabel} • {selectedRecipe.prepTime}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 leading-snug mt-0.5">
                  {selectedRecipe.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedRecipe(null)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Corps défilant */}
            <div className="p-5 overflow-y-auto space-y-5">
              {/* Sélecteur multiplicateur de portions */}
              <div className="bg-slate-50 rounded-2xl p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Scale className="w-4 h-4 text-emerald-600" /> Ajuster les portions
                  </span>
                  <span className="text-sm font-extrabold text-emerald-700">
                    {Math.round(selectedRecipe.calories * portionMultiplier)} kcal
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[0.5, 1, 1.5, 2].map((mult) => {
                    const active = portionMultiplier === mult;
                    return (
                      <button
                        key={mult}
                        type="button"
                        onClick={() => setPortionMultiplier(mult)}
                        className={`py-2 rounded-xl text-xs font-extrabold transition ${
                          active
                            ? 'bg-slate-900 text-emerald-400 shadow-xs'
                            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {String(mult).replace('.', ',')}x
                      </button>
                    );
                  })}
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs font-bold">
                  <div className="bg-emerald-50 text-emerald-700 py-1.5 rounded-lg">
                    P : {Math.round(selectedRecipe.protein * portionMultiplier)} g
                  </div>
                  <div className="bg-amber-50 text-amber-700 py-1.5 rounded-lg">
                    G : {Math.round(selectedRecipe.carbs * portionMultiplier)} g
                  </div>
                  <div className="bg-sky-50 text-sky-700 py-1.5 rounded-lg">
                    L : {Math.round(selectedRecipe.fat * portionMultiplier)} g
                  </div>
                </div>
              </div>

              {/* Ingrédients & grammages précis */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Grammages précis à mettre
                </h4>
                <ul className="divide-y divide-slate-100 bg-white border border-slate-100 rounded-2xl px-3.5">
                  {selectedRecipe.ingredients.map((ing, idx) => (
                    <li key={idx} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-semibold text-slate-800">{ing.name}</span>
                        {ing.note && (
                          <span className="block text-[10px] text-slate-400">{ing.note}</span>
                        )}
                      </div>
                      <span className="font-extrabold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg shrink-0">
                        {formatScaledAmount(ing.amount, portionMultiplier)} {ing.unit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Substitutions locales */}
              <div className="bg-sky-50/70 border border-sky-100 rounded-2xl p-3.5 space-y-2">
                <h4 className="text-xs font-extrabold text-sky-900 flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-sky-600" />
                  Si tu n'as pas l'ingrédient (substitutions locales)
                </h4>
                <ul className="space-y-1 text-xs text-sky-900/90 list-disc list-inside">
                  {selectedRecipe.substitutions.map((sub, i) => (
                    <li key={i}>{sub}</li>
                  ))}
                </ul>
              </div>

              {/* À ajouter / À éviter */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-3 space-y-1">
                  <h5 className="text-xs font-extrabold text-emerald-800 flex items-center gap-1.5">
                    <ThumbsUp className="w-3.5 h-3.5 text-emerald-600" /> À ajouter
                  </h5>
                  <p className="text-[11px] text-emerald-900/90 leading-relaxed">
                    {selectedRecipe.tipsAdd}
                  </p>
                </div>
                <div className="bg-rose-50/70 border border-rose-100 rounded-2xl p-3 space-y-1">
                  <h5 className="text-xs font-extrabold text-rose-800 flex items-center gap-1.5">
                    <ThumbsDown className="w-3.5 h-3.5 text-rose-600" /> À éviter
                  </h5>
                  <p className="text-[11px] text-rose-900/90 leading-relaxed">
                    {selectedRecipe.tipsAvoid}
                  </p>
                </div>
              </div>
            </div>

            {/* Pied de modale : ajout direct au journal */}
            <div className="p-4 border-t border-slate-100 bg-white">
              <button
                onClick={handleAddRecipeToJournal}
                className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition flex items-center justify-center gap-2 shadow-sm"
              >
                <Plus className="w-5 h-5 text-emerald-400" />
                <span>
                  Ajouter au journal du jour ({Math.round(selectedRecipe.calories * portionMultiplier)} kcal)
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODALE AJOUT / ÉDITION MANUELLE ================= */}
      {mealModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">
                {editingMeal ? 'Modifier le repas' : 'Ajouter un repas manuellement'}
              </h3>
              <button
                onClick={() => setMealModalOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveManualMeal} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nom du repas</label>
                <input
                  type="text"
                  required
                  value={formMeal.name}
                  onChange={(e) => setFormMeal({ ...formMeal, name: e.target.value })}
                  placeholder="Ex : Poulet grillé et riz basmati"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Catégorie</label>
                  <select
                    value={formMeal.category}
                    onChange={(e) => setFormMeal({ ...formMeal, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  >
                    {MEAL_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.fullLabel}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Portion</label>
                  <input
                    type="text"
                    value={formMeal.serving}
                    onChange={(e) => setFormMeal({ ...formMeal, serving: e.target.value })}
                    placeholder="1 assiette"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Calories (kcal)</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={formMeal.calories}
                  onChange={(e) => setFormMeal({ ...formMeal, calories: e.target.value })}
                  placeholder="450"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-emerald-700 mb-1">Protéines (g)</label>
                  <input
                    type="number"
                    min="0"
                    value={formMeal.protein}
                    onChange={(e) => setFormMeal({ ...formMeal, protein: e.target.value })}
                    placeholder="35"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-amber-700 mb-1">Glucides (g)</label>
                  <input
                    type="number"
                    min="0"
                    value={formMeal.carbs}
                    onChange={(e) => setFormMeal({ ...formMeal, carbs: e.target.value })}
                    placeholder="50"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-sky-700 mb-1">Lipides (g)</label>
                  <input
                    type="number"
                    min="0"
                    value={formMeal.fat}
                    onChange={(e) => setFormMeal({ ...formMeal, fat: e.target.value })}
                    placeholder="12"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500/30"
                  />
                </div>
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setMealModalOpen(false)}
                  className="flex-1 py-3 rounded-xl bg-slate-100 text-slate-700 text-sm font-bold hover:bg-slate-200 transition"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition"
                >
                  {editingMeal ? 'Mettre à jour' : 'Ajouter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Barre de navigation inférieure : Journal | Recettes | [Scanner] | Objectifs */}
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 pb-safe">
        <div className="max-w-xl mx-auto px-2 h-18 py-2 grid grid-cols-5 items-center">
          <button
            onClick={() => setActiveTab('journal')}
            className={`flex flex-col items-center gap-1 py-1.5 rounded-xl transition ${
              activeTab === 'journal' ? 'text-slate-900 font-bold' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px]">Journal</span>
          </button>

          <button
            onClick={() => setActiveTab('recipes')}
            className={`flex flex-col items-center gap-1 py-1.5 rounded-xl transition ${
              activeTab === 'recipes' ? 'text-slate-900 font-bold' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <ChefHat className="w-5 h-5" />
            <span className="text-[10px]">Recettes</span>
          </button>

          <div className="flex justify-center">
            <button
              onClick={() => setActiveTab('scanner')}
              className={`-mt-7 flex flex-col items-center justify-center w-14 h-14 rounded-2xl shadow-lg transition transform active:scale-95 ${
                activeTab === 'scanner'
                  ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                  : 'bg-slate-900 text-emerald-400 hover:bg-slate-800'
              }`}
              aria-label="Scanner un repas"
            >
              <Camera className="w-6 h-6" />
            </button>
          </div>

          <button
            onClick={() => setActiveTab('goals')}
            className={`flex flex-col items-center gap-1 py-1.5 rounded-xl transition col-span-2 ${
              activeTab === 'goals' ? 'text-slate-900 font-bold' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Target className="w-5 h-5" />
            <span className="text-[10px]">Objectifs & Profil</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
    </div>
  );
}