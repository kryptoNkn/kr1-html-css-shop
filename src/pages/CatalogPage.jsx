import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { IconClose, IconGrid, IconList } from '../components/Icons.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { EmptyState } from '../components/ui.jsx';
import {
  brands,
  categories,
  describeFilters,
  findProduct,
  filterProducts,
  PAGE_SIZE,
  paginate,
  parseCatalogQuery,
  priceBounds,
  products,
  SORTS,
  sortProducts,
  tasks,
} from '../data/catalog.js';

export default function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const query = parseCatalogQuery(params);
  const [open, setOpen] = useState(false);
  const [min, setMin] = useState(query.min || String(priceBounds.min));
  const [max, setMax] = useState(query.max || String(priceBounds.max));

  useEffect(() => {
    setMin(query.min || String(priceBounds.min));
    setMax(query.max || String(priceBounds.max));
  }, [query.min, query.max]);

  useEffect(() => {
    const narrow = open && window.innerWidth <= 1080;
    document.body.classList.toggle('is-locked', narrow);
    return () => document.body.classList.remove('is-locked');
  }, [open]);

  function update(patch, resetPage = true) {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      if (value === '' || value == null) next.delete(key);
      else next.set(key, String(value));
    });
    if (resetPage) next.delete('page');
    setParams(next);
  }

  const task = tasks.find((item) => item.id === params.get('task')) || null;
  const filtered = useMemo(() => {
    if (task) {
      return task.products.map((id) => findProduct(id)).filter(Boolean);
    }
    return sortProducts(filterProducts(products, query), query.sort);
  }, [query, task]);
  const page = paginate(filtered, query.page, PAGE_SIZE);
  const brandPool = filterProducts(products, query, 'brand');
  const counts = brandPool.reduce((map, item) => ({ ...map, [item.brandId]: (map[item.brandId] || 0) + 1 }), {});
  const chips = describeFilters(query);
  const category = categories.find((item) => item.id === query.category);
  const title = task?.title || (query.q ? `Поиск: ${query.q}` : category?.title || 'Каталог');

  function applyPrice() {
    const low = Math.min(Number(min) || priceBounds.min, Number(max) || priceBounds.max);
    const high = Math.max(Number(min) || priceBounds.min, Number(max) || priceBounds.max);
    update({
      min: low > priceBounds.min ? String(low) : '',
      max: high < priceBounds.max ? String(high) : '',
    });
  }

  function toggleBrand(id) {
    const next = query.brands.includes(id) ? query.brands.filter((item) => item !== id) : [...query.brands, id];
    update({ brand: next.join(',') });
  }

  function clearChip(id) {
    if (id.startsWith('brand:')) {
      update({ brand: query.brands.filter((item) => item !== id.slice(6)).join(',') });
      return;
    }
    if (id === 'category') update({ category: '', sub: '' });
    else update({ [id]: '' });
  }

  function go(nextPage) {
    update({ page: nextPage <= 1 ? '' : String(nextPage) }, false);
    document.getElementById('catalog-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="wrap">
      <header className="page-intro" id="catalog-top">
        <p className="crumbs"><Link to="/">Главная</Link><span>/</span><span>{title}</span></p>
        <h1>{title}</h1>
        <p>{task?.text || category?.description || 'Фильтры по линейке, цене и рейтингу. Сортировка помнит, зачем вы пришли.'}</p>
        <div className="subchips" aria-label="Категории">
          <Link className={!query.category ? 'is-on' : ''} to="/catalog">Все</Link>
          {categories.map((item) => (
            <Link key={item.id} className={query.category === item.id ? 'is-on' : ''} to={`/catalog?category=${item.id}`}>{item.name}</Link>
          ))}
        </div>
        {category ? (
          <div className="subchips" aria-label="Подкатегории">
            <button type="button" className={!query.sub ? 'is-on' : ''} onClick={() => update({ sub: '' })}>Все в разделе</button>
            {category.subs.map((sub) => (
              <button type="button" key={sub.id} className={query.sub === sub.id ? 'is-on' : ''} onClick={() => update({ sub: sub.id })}>{sub.name}</button>
            ))}
          </div>
        ) : null}
      </header>

      <div className="catalog-layout">
        {open ? <button type="button" className="filters-backdrop" aria-label="Закрыть фильтры" onClick={() => setOpen(false)} /> : null}
        <aside className={`filters ${open ? 'is-open' : ''}`} aria-label="Фильтры">
          <div className="row-between">
            <h2>Фильтры</h2>
            <button type="button" className="icon-btn filters-toggle" aria-label="Закрыть фильтры" onClick={() => setOpen(false)}><IconClose /></button>
          </div>
          <div className="filters-block">
            <strong>Цена</strong>
            <div className="range">
              <input type="range" min={priceBounds.min} max={priceBounds.max} value={Math.min(Number(min) || priceBounds.min, Number(max) || priceBounds.max)} onChange={(event) => setMin(event.target.value)} onMouseUp={applyPrice} onTouchEnd={applyPrice} aria-label="Минимальная цена" />
              <input type="range" min={priceBounds.min} max={priceBounds.max} value={Math.max(Number(min) || priceBounds.min, Number(max) || priceBounds.max)} onChange={(event) => setMax(event.target.value)} onMouseUp={applyPrice} onTouchEnd={applyPrice} aria-label="Максимальная цена" />
              <div className="range-nums">
                <input type="number" min={priceBounds.min} max={priceBounds.max} value={min} aria-label="Цена от" onChange={(event) => setMin(event.target.value)} onBlur={applyPrice} />
                <input type="number" min={priceBounds.min} max={priceBounds.max} value={max} aria-label="Цена до" onChange={(event) => setMax(event.target.value)} onBlur={applyPrice} />
              </div>
            </div>
          </div>
          <div className="filters-block">
            <strong>Линейки</strong>
            {brands.map((brand) => (
              <button type="button" key={brand.id} className={`check ${query.brands.includes(brand.id) ? 'is-on' : ''}`} onClick={() => toggleBrand(brand.id)} aria-pressed={query.brands.includes(brand.id)}>
                <span><i />{brand.name}</span>
                <span>{counts[brand.id] || 0}</span>
              </button>
            ))}
          </div>
          <div className="filters-block">
            <strong>Рейтинг</strong>
            <div className="rate-pills">
              {['', '4', '4.5'].map((value) => (
                <button type="button" key={value || 'all'} className={!value && !query.rating || query.rating === value ? 'is-on' : ''} onClick={() => update({ rating: value })}>
                  {value ? `от ${value}` : 'Любой'}
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="btn btn-line" onClick={() => setParams(new URLSearchParams())}>Сбросить</button>
          <button type="button" className="btn btn-ink filters-apply" onClick={() => setOpen(false)}>Показать {page.total}</button>
        </aside>

        <div>
          <div className="toolbar">
            <div className="toolbar-actions">
              <button type="button" className="btn btn-line filters-toggle" onClick={() => setOpen(true)}>Фильтры</button>
              <span className="muted">{page.total} {page.total % 10 === 1 && page.total % 100 !== 11 ? 'товар' : page.total % 10 >= 2 && page.total % 10 <= 4 && (page.total % 100 < 12 || page.total % 100 > 14) ? 'товара' : 'товаров'}</span>
            </div>
            <div className="toolbar-actions">
              <label className="sort">
                <span className="sr">Сортировка</span>
                <select value={query.sort} onChange={(event) => update({ sort: event.target.value === 'popular' ? '' : event.target.value })}>
                  {SORTS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                </select>
              </label>
              <div className="view-toggle" role="group" aria-label="Вид каталога">
                <button type="button" className={query.view === 'grid' ? 'is-on' : ''} aria-label="Плитка" aria-pressed={query.view === 'grid'} onClick={() => update({ view: '' }, false)}><IconGrid /></button>
                <button type="button" className={query.view === 'list' ? 'is-on' : ''} aria-label="Список" aria-pressed={query.view === 'list'} onClick={() => update({ view: 'list' }, false)}><IconList /></button>
              </div>
            </div>
          </div>
          {chips.length ? (
            <div className="chips">
              {chips.map((chip) => (
                <span className="chip" key={chip.id}>{chip.label}<button type="button" aria-label={`Убрать фильтр ${chip.label}`} onClick={() => clearChip(chip.id)}>×</button></span>
              ))}
              <button type="button" className="chip" onClick={() => setParams(new URLSearchParams())}>Сбросить всё</button>
            </div>
          ) : null}
          {page.total === 0 ? (
            <EmptyState title="Такого сочетания нет" text="Снимите один фильтр или вернитесь ко всей витрине." action={<button type="button" className="btn btn-ink" onClick={() => setParams(new URLSearchParams())}>Сбросить фильтры</button>} />
          ) : (
            <div className={`product-grid ${query.view === 'list' ? 'is-list' : ''}`}>
              {page.items.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          )}
          {page.pages > 1 ? (
            <nav className="pager" aria-label="Страницы">
              <button type="button" onClick={() => go(page.page - 1)} disabled={page.page === 1}>←</button>
              {Array.from({ length: page.pages }, (_, index) => (
                <button type="button" key={index + 1} className={page.page === index + 1 ? 'is-current' : ''} aria-current={page.page === index + 1 ? 'page' : undefined} onClick={() => go(index + 1)}>{index + 1}</button>
              ))}
              <button type="button" onClick={() => go(page.page + 1)} disabled={page.page === page.pages}>→</button>
            </nav>
          ) : null}
        </div>
      </div>
    </div>
  );
}
