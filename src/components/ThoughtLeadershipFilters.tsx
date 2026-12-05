import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ARCHIVE_TOPICS, type ArchiveTopicFilter } from '@/data/thoughtLeadership';

interface FilterOption {
  value: ArchiveTopicFilter;
  label: string;
}

interface ThoughtLeadershipFiltersProps {
  activeFilter: ArchiveTopicFilter;
  onFilterChange: (filter: ArchiveTopicFilter) => void;
  filterOptions: FilterOption[];
}

const tabColors: Record<ArchiveTopicFilter, { active: string; hover: string; dropdown: string }> = {
  all: {
    active: 'bg-foreground text-background',
    hover: 'hover:bg-foreground hover:text-background',
    dropdown: 'data-[state=checked]:bg-foreground data-[state=checked]:text-background data-[highlighted]:bg-foreground data-[highlighted]:text-background',
  },
  'Enterprise AI': {
    active: 'bg-cobalt text-cobalt-foreground',
    hover: 'hover:bg-cobalt hover:text-cobalt-foreground',
    dropdown: 'data-[state=checked]:bg-cobalt data-[state=checked]:text-cobalt-foreground data-[highlighted]:bg-cobalt data-[highlighted]:text-cobalt-foreground',
  },
  'User Experience': {
    active: 'bg-primary text-primary-foreground',
    hover: 'hover:bg-primary hover:text-primary-foreground',
    dropdown: 'data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[highlighted]:bg-primary data-[highlighted]:text-primary-foreground',
  },
  'Go-to-Market': {
    active: 'bg-oxblood text-oxblood-foreground',
    hover: 'hover:bg-oxblood hover:text-oxblood-foreground',
    dropdown: 'data-[state=checked]:bg-oxblood data-[state=checked]:text-oxblood-foreground data-[highlighted]:bg-oxblood data-[highlighted]:text-oxblood-foreground',
  },
  Inclusion: {
    active: 'bg-accent text-accent-foreground',
    hover: 'hover:bg-accent hover:text-accent-foreground',
    dropdown: 'data-[state=checked]:bg-accent data-[state=checked]:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground',
  },
};

export default function ThoughtLeadershipFilters({
  activeFilter,
  onFilterChange,
  filterOptions,
}: ThoughtLeadershipFiltersProps) {
  return (
    <>
      <div className="hidden md:flex gap-3 flex-wrap" role="group" aria-label="Topic filters">
        {filterOptions.map(({ value, label }) => {
          const isActive = activeFilter === value;
          return (
            <Button
              key={value}
              variant="brutalist-outline"
              onClick={() => onFilterChange(value)}
              aria-pressed={isActive}
              aria-controls="thought-leadership-grid"
              className={`h-auto px-6 py-3 font-black text-sm border-4 border-foreground transition-all duration-200 shadow-neo-sm focus:ring-4 focus:ring-focus-ring focus:ring-offset-2 ${
                isActive
                  ? `${tabColors[value].active} ${tabColors[value].hover} translate-x-[2px] translate-y-[2px] shadow-none`
                  : `bg-background text-foreground ${tabColors[value].hover} hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none`
              }`}
            >
              {label}
            </Button>
          );
        })}
      </div>

      <div className="md:hidden">
        <label htmlFor="topic-filter" className="sr-only">Filter content by topic</label>
        <Select value={activeFilter} onValueChange={(value) => {
          if (value === 'all' || ARCHIVE_TOPICS.some((topic) => topic === value)) {
            onFilterChange(value as ArchiveTopicFilter);
          }
        }}>
          <SelectTrigger
            id="topic-filter"
            className="w-full border-4 border-foreground bg-background text-foreground font-black shadow-neo-sm focus:ring-4 focus:ring-focus-ring"
            aria-label="Topic filter"
            aria-controls="thought-leadership-grid"
          >
            <SelectValue placeholder="Filter by topic" />
          </SelectTrigger>
          <SelectContent className="bg-background border-4 border-foreground z-50 shadow-neo-lg">
            {filterOptions.map(({ value, label }) => (
              <SelectItem
                key={value}
                value={value}
                className={`font-bold cursor-pointer py-3 border-b-2 border-foreground/10 last:border-0 ${tabColors[value].dropdown}`}
              >
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </>
  );
}