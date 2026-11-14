import { SymbolView } from 'expo-symbols';
import { useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { SearchCancelled, searchOnline, type OnlineSearchResponse } from '@/api/search';
import { OnlineResultCard } from '@/components/online-result-card';
import { applyFilters, initialFilters, ResultFilters, type ResultFilterState } from '@/components/result-filters';
import { ProductCard } from '@/components/product-card';
import { SearchFilterPanel } from '@/components/search-filter-panel';
import { AppText } from '@/components/ui/app-text';
import { Card, Chip, Screen } from '@/components/ui/primitives';
import { countFilters, describeFilters, NO_SEARCH_FILTERS, type SearchFilters } from '@/data/catalog';
import { demoProducts } from '@/data/demo';
import { useWishlist } from '@/state/wishlist-store';
import { useAppTheme } from '@/theme/theme-provider';
import { HIT_TARGET, spacing } from '@/theme/tokens';

const suggestions = [
  'White sneakers size 40 under 250 DT',
  'Black leather jacket under 300 DT',
  'Elegant everyday handbag under 200 DT',
];

type State =
  | { kind: 'idle' }
  | { kind: 'loading'; query: string; key: string }
  | { kind: 'error'; message: string }
  | { kind: 'done'; data: OnlineSearchResponse };

export default function ShopScreen() {
  const { theme } = useAppTheme();
  const { isSaved, toggle } = useWishlist();
  const [query, setQuery] = useState('');
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [filters, setFilters] = useState<ResultFilterState>(initialFilters);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>(NO_SEARCH_FILTERS);
  const inFlight = useRef<AbortController | null>(null);

  async function runSearch(text: string) {
    const typed = text.trim();
    // No text but filters chosen: browse using the filters alone.
    const q = typed.length >= 2 ? typed : countFilters(searchFilters) > 0 ? describeFilters(searchFilters) : '';
    if (q.length < 2) return;
    // Don't start the same search (same words and filters) twice while it's still running.
    const key = `${q.toLowerCase()}|${JSON.stringify(searchFilters)}`;
    if (state.kind === 'loading' && state.key === key) return;
    inFlight.current?.abort();
    const controller = new AbortController();
    inFlight.current = controller;
    if (typed.length >= 2) setQuery(typed);
    setState({ kind: 'loading', query: q, key });
    try {
      const data = await searchOnline(q, searchFilters, controller.signal);
      setFilters(initialFilters);
      setState({ kind: 'done', data });
    } catch (error) {
      if (error instanceof SearchCancelled) return;
      setState({ kind: 'error', message: error instanceof Error ? error.message : 'Search failed.' });
    }
  }

  const demoRows: (typeof demoProducts)[] = [];
  for (let i = 0; i < demoProducts.length; i += 2) demoRows.push(demoProducts.slice(i, i + 2));

  return (
    <Screen title="Shop" subtitle="Search stores online">
      <View style={[styles.search, { backgroundColor: theme.colors.surface, borderRadius: theme.radius.md, borderColor: theme.colors.border }]}>
        <SymbolView name="magnifyingglass" size={18} tintColor={theme.colors.textMuted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={() => runSearch(query)}
          placeholder="What are you looking for?"
          placeholderTextColor={theme.colors.textMuted}
          accessibilityLabel="Search products online"
          returnKeyType="search"
          style={[styles.input, { color: theme.colors.text, fontFamily: theme.fonts.body }]}
        />
        {query.length > 0 ? (
          <Pressable onPress={() => setQuery('')} accessibilityRole="button" accessibilityLabel="Clear search" style={styles.clear}>
            <SymbolView name="xmark.circle.fill" size={18} tintColor={theme.colors.textMuted} />
          </Pressable>
        ) : null}
      </View>

      <SearchFilterPanel value={searchFilters} onChange={setSearchFilters} onApply={() => runSearch(query)} />

      {state.kind === 'idle' ? (
        <View style={{ gap: spacing.sm }}>
          <AppText variant="caption" tone="muted">Try:</AppText>
          <View style={styles.suggestions}>
            {suggestions.map((s) => <Chip key={s} label={s} onPress={() => runSearch(s)} />)}
          </View>
        </View>
      ) : null}

      {state.kind === 'loading' ? (
        <Card style={styles.status}>
          <ActivityIndicator color={theme.colors.primary} />
          <AppText variant="label" tone="muted" style={{ flex: 1 }}>
            Searching {countFilters(searchFilters) > 0 ? 'your chosen stores' : 'stores'} for “{state.query}”… this can take up to a minute.
          </AppText>
        </Card>
      ) : null}

      {state.kind === 'error' ? (
        <Card style={[styles.status, { backgroundColor: theme.colors.accentSoft }]}>
          <SymbolView name="exclamationmark.triangle" size={20} tintColor={theme.colors.danger} />
          <AppText variant="label" style={{ flex: 1 }}>{state.message}</AppText>
        </Card>
      ) : null}

      {state.kind === 'done' ? (
        <DoneResults data={state.data} filters={filters} onChangeFilters={setFilters} />
      ) : null}

      {state.kind !== 'done' ? (
        <View style={{ gap: spacing.md }}>
          <AppText variant="title">Demo products</AppText>
          {demoRows.map((row) => (
            <View key={row.map((p) => p.id).join('-')} style={styles.row}>
              {row.map((p) => (
                <ProductCard key={p.id} product={p} saved={isSaved(p.id)} onToggleSave={() => toggle(p)} />
              ))}
              {row.length === 1 ? <View style={{ flex: 1 }} /> : null}
            </View>
          ))}
        </View>
      ) : null}
    </Screen>
  );
}

function DoneResults({ data, filters, onChangeFilters }: {
  data: OnlineSearchResponse;
  filters: ResultFilterState;
  onChangeFilters: (f: ResultFilterState) => void;
}) {
  const visible = applyFilters(data.results, filters);
  if (data.results.length === 0) {
    return (
      <AppText variant="caption" tone="muted">
        No matching products found. Try different words, a brand name, or a higher budget.
      </AppText>
    );
  }
  return (
    <View style={{ gap: spacing.md }}>
      <ResultFilters results={data.results} value={filters} onChange={onChangeFilters} />
      <AppText variant="caption" tone="muted">
        {visible.length === data.results.length
          ? `${data.results.length} found online.`
          : `Showing ${visible.length} of ${data.results.length}.`}{' '}
        Prices as shown on the store’s page at search time — check the store before buying.
      </AppText>
      {visible.map((r, i) => <OnlineResultCard key={`${i}-${r.url}`} result={r} />)}
    </View>
  );
}

const styles = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingLeft: spacing.lg, minHeight: HIT_TARGET + 4, borderWidth: 1 },
  input: { flex: 1, fontSize: 15, paddingVertical: spacing.md },
  clear: { width: HIT_TARGET, height: HIT_TARGET, alignItems: 'center', justifyContent: 'center' },
  suggestions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  status: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  row: { flexDirection: 'row', gap: spacing.md },
});
