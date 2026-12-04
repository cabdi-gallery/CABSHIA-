
// CABSHIA MEMORY WALL - SUPABASE VERSION

const SUPABASE_URL = "https://gllpjskthchlvrhaafuj.supabase.co";
const SUPABASE_KEY = "sb_publishable_eTc0tFn1jSmOIxy6aF6Qwg_-hBMqkXh";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const BUCKET = "cabshia-memories";

let currentUser = null;
let isAdmin = false;
let selectedImages = [];
let memoriesCache = [];
let likedMemoryIds = new Set();
let savedMemoryIds = new Set();
let likeCounts = {};
let memoryActionsReady = true;

const form = document.getElementById("memoryForm");
const formSection = document.getElementById("memoryFormSection");
const gallery = document.getElementById("memoryGallery");
const timeline = document.getElementById("memoryTimeline");
const imageInput = document.getElementById("memoryImages");
const imagePreview = document.getElementById("imagePreview");
const modal = document.getElementById("memoryModal");
const modalBody = document.getElementById("modalBody");

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function formatDate(date) {
  if (!date) return "";

  return new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function openForm() {
  formSection.classList.remove("hidden");
  formSection.scrollIntoView({ behavior: "smooth" });
}

function closeForm() {
  formSection.classList.add("hidden");
}

document.getElementById("openFormBtn")
  .addEventListener("click", openForm);

document.getElementById("closeFormBtn")
  .addEventListener("click", closeForm);

imageInput.addEventListener("change", () => {
  selectedImages = Array.from(imageInput.files || []);
  imagePreview.innerHTML = "";

  selectedImages.forEach(file => {
    if (!file.type.startsWith("image/")) return;

    const image = document.createElement("img");
    const url = URL.createObjectURL(file);

    image.src = url;
    image.alt = file.name;
    image.onload = () => URL.revokeObjectURL(url);

    imagePreview.appendChild(image);
  });
});

// Upload photos into the private Supabase bucket
async function uploadPhotos(files) {
  const paths = [];

  for (const file of files) {
    if (!file.type.startsWith("image/")) continue;

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filePath = `${currentUser.id}/${Date.now()}-${crypto.randomUUID()}-${safeName}`;

    const { error } = await supabaseClient.storage
      .from(BUCKET)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type
      });

    if (error) {
      // Remove files already uploaded if a later upload fails
      if (paths.length) {
        await supabaseClient.storage.from(BUCKET).remove(paths);
      }
      throw error;
    }

    paths.push(filePath);
  }

  return paths;
}

// Create temporary secure URLs for private images
async function getPhotoURL(path) {
  const { data, error } = await supabaseClient.storage
    .from(BUCKET)
    .createSignedUrl(path, 3600);

  if (error) {
    console.error("Image URL error:", error);
    return "";
  }

  return data.signedUrl;
}

// Save a new memory
form.addEventListener("submit", async event => {
  event.preventDefault();

  const title = document.getElementById("memoryTitle").value.trim();
  const date = document.getElementById("memoryDateInput").value;
  const category = document.getElementById("memoryCategory").value;
  const description = document.getElementById("memoryDescription").value.trim();

  if (!title || !date) {
    alert("Please enter a title and date.");
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = "Saving...";

  let uploadedPaths = [];

  try {
    uploadedPaths = await uploadPhotos(selectedImages);

    const { error } = await supabaseClient
      .from("memories")
      .insert({
        title,
        memory_date: date,
        category,
        description,
        photo_paths: uploadedPaths,
        created_by: currentUser.id,
        status: isAdmin ? "approved" : "pending"
      });

    if (error) throw error;

    form.reset();
    selectedImages = [];
    imagePreview.innerHTML = "";
    closeForm();

    await renderMemories();

    alert(
      isAdmin
        ? "Your memory has been saved ✦"
        : "Your memory has been submitted for approval ✦"
    );

  } catch (error) {
    console.error("Save memory error:", error);

    // Clean up uploaded images if the database insert failed
    if (uploadedPaths.length) {
      await supabaseClient.storage.from(BUCKET).remove(uploadedPaths);
    }

    alert("Memory could not be saved. Please try again.");

  } finally {
    button.disabled = false;
    button.textContent = "Save This Memory ✦";
  }
});

// Load shared likes and saves for the two CABSHIA members
async function loadMemoryActions() {
  const [likesResult, savesResult] = await Promise.all([
    supabaseClient.from("memory_likes").select("memory_id,user_id"),
    supabaseClient.from("memory_saves").select("memory_id,user_id")
  ]);
  if (likesResult.error) throw likesResult.error;
  if (savesResult.error) throw savesResult.error;

  likedMemoryIds = new Set();
  savedMemoryIds = new Set();
  likeCounts = {};
  (likesResult.data || []).forEach(row => {
    likeCounts[row.memory_id] = (likeCounts[row.memory_id] || 0) + 1;
    if (row.user_id === currentUser.id) likedMemoryIds.add(row.memory_id);
  });
  (savesResult.data || []).forEach(row => {
    if (row.user_id === currentUser.id) savedMemoryIds.add(row.memory_id);
  });
}

async function toggleMemoryAction(memoryId, action) {
  if (!memoryActionsReady) {
    alert("Like and Save are not ready yet. Please complete the CABSHIA Memory Actions SQL setup in Supabase.");
    return;
  }
  const table = action === "like" ? "memory_likes" : "memory_saves";
  const active = action === "like" ? likedMemoryIds.has(memoryId) : savedMemoryIds.has(memoryId);
  const button = document.querySelector(`[data-memory-action="${action}"][data-memory-id="${CSS.escape(memoryId)}"]`);
  if (button) button.disabled = true;

  try {
    const result = active
      ? await supabaseClient.from(table).delete().eq("memory_id", memoryId).eq("user_id", currentUser.id)
      : await supabaseClient.from(table).insert({ memory_id: memoryId, user_id: currentUser.id });
    if (result.error) throw result.error;
    await loadMemoryActions();
    await renderMemories();
    if (!modal.classList.contains("hidden")) await showMemory(memoryId);
  } catch (error) {
    console.error("Memory action error:", error);
    alert("Could not update this memory. Please try again.");
    if (button) button.disabled = false;
  }
}

// Load memories permitted by the database RLS policies
async function getAllMemories() {
  const { data, error } = await supabaseClient
    .from("memories")
    .select("*")
    .order("memory_date", { ascending: false });

  if (error) throw error;

  memoriesCache = data || [];
  return memoriesCache;
}

async function renderMemories() {
  try {
    const memories = await getAllMemories();

    const search = document.getElementById("searchMemories")
      .value.toLowerCase().trim();

    const category = document.getElementById("filterCategory").value;

    const filtered = memories.filter(memory => {
      const matchesSearch =
        (memory.title || "").toLowerCase().includes(search) ||
        (memory.description || "").toLowerCase().includes(search);

      const matchesCategory =
        category === "All" || memory.category === category;

      return matchesSearch && matchesCategory;
    });

    gallery.innerHTML = "";
    timeline.innerHTML = "";

    document.getElementById("emptyMessage").style.display =
      filtered.length === 0 ? "block" : "none";

    for (const memory of filtered) {
      const card = document.createElement("article");
      card.className = "memory-card";

      if (memory.photo_paths && memory.photo_paths.length) {
        const image = document.createElement("img");
        image.className = "card-image";
        image.alt = memory.title;

        image.src = await getPhotoURL(memory.photo_paths[0]);
        card.appendChild(image);
      } else {
        const placeholder = document.createElement("div");
        placeholder.className = "card-no-image";
        placeholder.textContent = "✦";
        card.appendChild(placeholder);
      }

      const info = document.createElement("div");
      info.className = "memory-card-info";

      info.innerHTML = `
        <span>${escapeHTML(memory.category)}</span>
        <h3>${escapeHTML(memory.title)}</h3>
        <p>${escapeHTML(formatDate(memory.memory_date))}</p>
        <span class="photo-count">📸 ${(memory.photo_paths || []).length} photo(s)</span>
        ${memory.status === "pending" ? '<span class="pending-label">Waiting for approval</span>' : ""}
        <div class="memory-actions">
          <button type="button" class="memory-action ${likedMemoryIds.has(memory.id) ? "is-active" : ""}" data-memory-action="like" data-memory-id="${escapeHTML(memory.id)}">♥ Like <span>${likeCounts[memory.id] || 0}</span></button>
          <button type="button" class="memory-action ${savedMemoryIds.has(memory.id) ? "is-active" : ""}" data-memory-action="save" data-memory-id="${escapeHTML(memory.id)}">${savedMemoryIds.has(memory.id) ? "★ Saved" : "☆ Save"}</button>
        </div>
      `;

      card.appendChild(info);
      info.querySelectorAll("[data-memory-action]").forEach(button => {
        button.addEventListener("click", async event => {
          event.stopPropagation();
          await toggleMemoryAction(memory.id, button.dataset.memoryAction);
        });
      });
      card.addEventListener("click", () => showMemory(memory.id));
      gallery.appendChild(card);
    }

    for (const memory of memories) {
      const item = document.createElement("article");
      item.className = "timeline-item";

      item.innerHTML = `
        <span>${escapeHTML(formatDate(memory.memory_date))}</span>
        <h3>${escapeHTML(memory.title)}</h3>
        <p>${escapeHTML(memory.category)}</p>
      `;

      item.addEventListener("click", () => showMemory(memory.id));
      timeline.appendChild(item);
    }

  } catch (error) {
    console.error("Load memories error:", error);
    alert("Memory Wall could not load memories. Please refresh.");
  }
}

// Open one memory
async function showMemory(id) {
  const memory = memoriesCache.find(item => item.id === id);
  if (!memory) return;

  const photoURLs = await Promise.all(
    (memory.photo_paths || []).map(path => getPhotoURL(path))
  );

  const photosHTML = photoURLs
    .filter(url => url)
    .map(url => `
      <img src="${escapeHTML(url)}" alt="Memory photo">
    `)
    .join("");

  modalBody.innerHTML = `
    <span class="section-label">${escapeHTML(memory.category)}</span>
    <h2>${escapeHTML(memory.title)}</h2>
    <span class="memory-date">
      ${escapeHTML(formatDate(memory.memory_date))}
    </span>

    <div class="modal-photos">${photosHTML}</div>

    <p>${escapeHTML(memory.description || "A special memory to remember.")}</p>
    <div class="memory-actions modal-memory-actions">
      <button type="button" class="memory-action ${likedMemoryIds.has(memory.id) ? "is-active" : ""}" data-memory-action="like" data-memory-id="${escapeHTML(memory.id)}">♥ Like <span>${likeCounts[memory.id] || 0}</span></button>
      <button type="button" class="memory-action ${savedMemoryIds.has(memory.id) ? "is-active" : ""}" data-memory-action="save" data-memory-id="${escapeHTML(memory.id)}">${savedMemoryIds.has(memory.id) ? "★ Saved" : "☆ Save"}</button>
    </div>

    ${memory.status === "pending"
      ? "<p>This memory is waiting for admin approval.</p>"
      : ""}

    ${isAdmin && memory.status === "pending"
      ? '<button class="gold-button" id="approveMemoryBtn">Approve Memory</button>'
      : ""}

    ${isAdmin
      ? '<button class="delete-button" id="deleteMemoryBtn">Delete this memory</button>'
      : ""}
  `;

  modal.classList.remove("hidden");
  modalBody.querySelectorAll("[data-memory-action]").forEach(button => {
    button.addEventListener("click", async () => {
      await toggleMemoryAction(memory.id, button.dataset.memoryAction);
    });
  });

  const approveButton = document.getElementById("approveMemoryBtn");

  if (approveButton) {
    approveButton.addEventListener("click", async () => {
      approveButton.disabled = true;
      approveButton.textContent = "Approving...";

      const { error } = await supabaseClient
        .from("memories")
        .update({ status: "approved" })
        .eq("id", memory.id);

      if (error) {
        console.error(error);
        alert("Could not approve this memory.");
        approveButton.disabled = false;
        approveButton.textContent = "Approve Memory";
        return;
      }

      modal.classList.add("hidden");
      await renderMemories();
      alert("Memory approved ✦");
    });
  }

  const deleteButton = document.getElementById("deleteMemoryBtn");

  if (deleteButton) {
    deleteButton.addEventListener("click", async () => {
      if (!confirm("Delete this memory and its photos?")) return;

      deleteButton.disabled = true;

      const { error } = await supabaseClient
        .from("memories")
        .delete()
        .eq("id", memory.id);

      if (error) {
        console.error(error);
        alert("Could not delete this memory.");
        deleteButton.disabled = false;
        return;
      }

      // Remove its photos from private storage
      if (memory.photo_paths && memory.photo_paths.length) {
        const { error: storageError } = await supabaseClient.storage
          .from(BUCKET)
          .remove(memory.photo_paths);

        if (storageError) {
          console.error("Photo cleanup error:", storageError);
        }
      }

      modal.classList.add("hidden");
      await renderMemories();
    });
  }
}

document.getElementById("closeModalBtn").addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
});

document.getElementById("searchMemories")
  .addEventListener("input", renderMemories);

document.getElementById("filterCategory")
  .addEventListener("change", renderMemories);

// Start Memory Wall
async function startMemoryWall() {
  const { data, error } = await supabaseClient.auth.getUser();

  if (error || !data.user) {
    console.error("CABSHIA authentication check:", error);
    window.location.href = "login.html";
    return;
  }

  currentUser = data.user;

  try {
    const { data: adminResult, error: adminError } =
      await supabaseClient.rpc("is_cabshia_admin");
    if (adminError) throw adminError;
    isAdmin = adminResult === true;
  } catch (error) {
    console.error("CABSHIA role check:", error);
    alert("Your account is signed in, but CABSHIA could not check your access role. Please try again.");
    return;
  }

  try {
    await loadMemoryActions();
    memoryActionsReady = true;
  } catch (error) {
    memoryActionsReady = false;
    console.error("Memory Like/Save setup is not complete:", error);
    alert("You are signed in. Memory Wall is available, but Like and Save need the Supabase SQL setup first.");
  }

  await renderMemories();
}

startMemoryWall();
