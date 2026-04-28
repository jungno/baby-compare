var COMPARE_KEY = 'baby_compare';
var MAX_COMPARE = 4;

function getCompareList() {
  try {
    return JSON.parse(localStorage.getItem(COMPARE_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function saveCompareList(list) {
  localStorage.setItem(COMPARE_KEY, JSON.stringify(list));
}

function toggleCompare(id, name) {
  var list = getCompareList();
  var idx = list.findIndex(function (item) { return item.id === id; });

  if (idx >= 0) {
    list.splice(idx, 1);
  } else {
    if (list.length >= MAX_COMPARE) {
      alert('최대 ' + MAX_COMPARE + '개까지 비교할 수 있습니다.');
      return;
    }
    list.push({ id: id, name: name });
  }

  saveCompareList(list);
  updateCompareButtons();
  updateCompareBar();
}

function updateCompareButtons() {
  var ids = getCompareList().map(function (item) { return item.id; });

  document.querySelectorAll('.compare-toggle[data-id]').forEach(function (btn) {
    var pid = parseInt(btn.dataset.id);
    var label = btn.querySelector('.toggle-label');
    var isIn = ids.indexOf(pid) >= 0;
    btn.classList.toggle('active', isIn);
    if (label) label.textContent = isIn ? '선택됨' : '비교';
  });
}

function updateCompareBar() {
  var list = getCompareList();
  var bar = document.getElementById('compare-bar');
  if (!bar) return;

  if (list.length === 0) {
    bar.classList.add('hidden');
    return;
  }

  bar.classList.remove('hidden');
  bar.querySelector('.compare-count').textContent = list.length + '개 선택됨';

  var itemsEl = document.getElementById('compare-items');
  itemsEl.innerHTML = '';
  list.forEach(function (item) {
    var tag = document.createElement('span');
    tag.className = 'compare-item-tag';

    var nameNode = document.createTextNode(item.name + ' ');
    tag.appendChild(nameNode);

    var closeBtn = document.createElement('button');
    closeBtn.textContent = '×';
    closeBtn.setAttribute('aria-label', item.name + ' 제거');
    closeBtn.addEventListener('click', function () {
      toggleCompare(item.id, item.name);
    });
    tag.appendChild(closeBtn);
    itemsEl.appendChild(tag);
  });
}

function goCompare() {
  var list = getCompareList();
  if (list.length < 2) {
    alert('비교할 상품을 2개 이상 선택해주세요.');
    return;
  }
  var ids = list.map(function (item) { return item.id; }).join(',');
  window.location.href = '/compare?ids=' + ids;
}

function clearCompare() {
  saveCompareList([]);
  updateCompareButtons();
  updateCompareBar();
}

document.addEventListener('DOMContentLoaded', function () {
  updateCompareButtons();
  updateCompareBar();
});
